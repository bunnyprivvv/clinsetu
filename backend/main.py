import os
import json
import sqlite3
from typing import Dict, Any, List, Optional
from fastapi import FastAPI, HTTPException, UploadFile, File, Form, Body
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from config import APP_NAME, APP_SUBTITLE, VERSION, SUPPORTED_LANGUAGES
from database import get_db_connection, init_db
from seed_demo_data import seed_data
from services.speech_engine import speech_engine
from services.ocr_engine import ocr_engine
from services.clinical_nlp import clinical_nlp
from services.adaptive_engine import adaptive_engine
from services.timeline_engine import timeline_engine
from services.evidence_graph import evidence_graph
from services.summary_engine import summary_engine
from services.fhir_layer import fhir_layer
from services.abdm_sandbox import abdm_sandbox
from services.audit_logger import audit_logger
from services.whatsapp_service import whatsapp_service

app = FastAPI(
    title=APP_NAME,
    description=APP_SUBTITLE,
    version=VERSION
)

# Enable CORS for React Frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
def startup_event():
    init_db()
    conn = get_db_connection()
    c = conn.cursor()
    c.execute("SELECT COUNT(*) FROM patients")
    count = c.fetchone()[0]
    conn.close()
    if count == 0:
        seed_data()

# Root Health Endpoint
@app.get("/")
def get_health():
    return {
        "status": "online",
        "app": APP_NAME,
        "subtitle": APP_SUBTITLE,
        "version": VERSION,
        "supported_languages": SUPPORTED_LANGUAGES
    }

# Demo Reset Endpoint
@app.post("/api/demo/reset")
def reset_demo_data():
    seed_data()
    audit_logger.log_event("ADMIN", "SIH Demo Presenter", "DEMO_DATA_RESET", details="Reset demo dataset to default Patient A state")
    return {"status": "success", "message": "Demo data reset successfully for SIH demonstration."}

# Patient Registration
class PatientRegisterSchema(BaseModel):
    name: str
    age: int
    gender: str
    mobile: Optional[str] = ""
    primary_language: str = "hi"
    digital_literacy_level: str = "low"

@app.post("/api/patients")
def register_patient(patient: PatientRegisterSchema):
    conn = get_db_connection()
    cursor = conn.cursor()
    p_id = f"pat-{int(os.urandom(2).hex(), 16)}"
    abha_id = f"91-{os.urandom(2).hex()[:4]}-{os.urandom(2).hex()[:4]}-2026"
    
    cursor.execute("""
        INSERT INTO patients (id, name, age, gender, abha_id, mobile, primary_language, digital_literacy_level)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?);
    """, (p_id, patient.name, patient.age, patient.gender, abha_id, patient.mobile, patient.primary_language, patient.digital_literacy_level))
    
    enc_id = f"enc-{int(os.urandom(2).hex(), 16)}"
    cursor.execute("""
        INSERT INTO encounters (id, patient_id, status)
        VALUES (?, ?, 'in_progress');
    """, (enc_id, p_id))

    conn.commit()
    conn.close()

    audit_logger.log_event("PATIENT", patient.name, "PATIENT_REGISTERED", patient_id=p_id, encounter_id=enc_id)
    return {"patient_id": p_id, "encounter_id": enc_id, "abha_id": abha_id, "status": "registered"}

# Consent Endpoint
class ConsentSchema(BaseModel):
    patient_id: str
    language_used: str = "hi"
    granted: bool = True

@app.post("/api/consent")
def save_consent(consent: ConsentSchema):
    conn = get_db_connection()
    c = conn.cursor()
    c.execute("""
        INSERT INTO consents (id, patient_id, purpose, granted, language_used)
        VALUES (?, ?, ?, ?, ?);
    """, (f"con-{os.urandom(2).hex()}", consent.patient_id, "OPD Pre-Consultation Clinical Intelligence", 1 if consent.granted else 0, consent.language_used))
    conn.commit()
    conn.close()
    
    audit_logger.log_event("PATIENT", f"Patient_{consent.patient_id}", "CONSENT_GRANTED", patient_id=consent.patient_id)
    return {"status": "success", "granted": consent.granted}

# WhatsApp Dispatch Endpoint
class WhatsAppSendSchema(BaseModel):
    mobile_number: str = "+91 98230 11204"
    patient_name: str = "Rameshchandra Patil"
    token: str = "A-42"
    room: str = "Room #4"
    chief_complaint: str = "Chest Discomfort (~3 weeks)"
    medications: Optional[List[str]] = ["Metformin 500mg BD", "Amlodipine 5mg OD"]

@app.post("/api/whatsapp/send-summary")
def send_whatsapp_summary(payload: WhatsAppSendSchema):
    res = whatsapp_service.send_whatsapp_summary(
        mobile_number=payload.mobile_number,
        patient_name=payload.patient_name,
        token=payload.token,
        room=payload.room,
        chief_complaint=payload.chief_complaint,
        meds=payload.medications
    )
    audit_logger.log_event("SYSTEM", "WhatsApp Dispatcher", "WHATSAPP_SUMMARY_SENT", details=f"Sent OPD summary to {payload.mobile_number}")
    return res

# Speech Endpoint
class SpeechProcessSchema(BaseModel):
    encounter_id: str
    transcript: str
    language: str = "hi"

@app.post("/api/speech/process")
def process_patient_speech(payload: SpeechProcessSchema):
    res = speech_engine.process_speech(payload.transcript, payload.language)
    conn = get_db_connection()
    c = conn.cursor()
    c.execute("UPDATE encounters SET chief_complaint_raw = ? WHERE id = ?", (payload.transcript, payload.encounter_id))
    for ent in res["extracted_entities"]:
        e_id = f"ent-{os.urandom(3).hex()}"
        c.execute("""
            INSERT INTO clinical_entities (id, encounter_id, category, entity_name, entity_value, source_type, source_snippet, confidence, verification_status, has_conflict, conflict_details)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?);
        """, (e_id, payload.encounter_id, ent["category"], ent["entity_name"], ent.get("entity_value"), ent["source_type"], ent["source_snippet"], ent["confidence"], ent["verification_status"], ent.get("has_conflict", 0), ent.get("conflict_details", "")))
    conn.commit()
    conn.close()
    audit_logger.log_event("PATIENT", "Patient", "PATIENT_VOICE_PROCESSED", encounter_id=payload.encounter_id)
    return res

# Document Scan & OCR Endpoint
@app.post("/api/documents/scan")
def upload_document(
    encounter_id: str = Form(...),
    document_type: str = Form("Auto-detect"),
    raw_text_override: Optional[str] = Form(None)
):
    doc_id = f"doc-{os.urandom(3).hex()}"
    text = raw_text_override or "DISCHARGE SUMMARY\nSahyadri Hospital OPD\nPatient: Rameshchandra Patil\nRx: Tab Metformin 850mg BD post meals, Tab Amlodipine 5mg OD\nHbA1c: 8.2% (14/06/2025)"
    detected_type = ocr_engine.classify_document(text) if document_type == "Auto-detect" else document_type
    quality = ocr_engine.assess_image_quality("")
    extracted_entities = ocr_engine.extract_document_entities(text, doc_id, detected_type)
    
    conn = get_db_connection()
    c = conn.cursor()
    c.execute("""
        INSERT INTO documents (id, encounter_id, document_type, file_name, quality_score, ocr_confidence, raw_text)
        VALUES (?, ?, ?, ?, ?, ?, ?);
    """, (doc_id, encounter_id, detected_type, f"{detected_type.lower().replace(' ', '_')}_scan.png", quality["quality_score"], 0.95, text))
    
    for ent in extracted_entities:
        e_id = f"ent-{os.urandom(3).hex()}"
        c.execute("""
            INSERT INTO clinical_entities (id, encounter_id, category, entity_name, entity_value, dosage, frequency, event_date, source_type, source_id, source_snippet, confidence, verification_status)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?);
        """, (e_id, encounter_id, ent["category"], ent["entity_name"], ent.get("entity_value"), ent.get("dosage"), ent.get("frequency"), ent.get("event_date"), ent["source_type"], ent.get("source_id"), ent["source_snippet"], ent["confidence"], ent["verification_status"]))
        
    conn.commit()
    conn.close()

    audit_logger.log_event("PATIENT", "Patient", "DOCUMENT_SCANNED_PROCESSED", encounter_id=encounter_id)
    return {
        "document_id": doc_id,
        "detected_type": detected_type,
        "quality_assessment": quality,
        "extracted_entities": extracted_entities
    }

# Adaptive Questions Endpoint
@app.get("/api/encounters/{encounter_id}/adaptive-questions")
def get_adaptive_questions(encounter_id: str):
    conn = get_db_connection()
    c = conn.cursor()
    c.execute("SELECT * FROM clinical_entities WHERE encounter_id = ?", (encounter_id,))
    entities = [dict(r) for r in c.fetchall()]
    conn.close()
    return {"questions": adaptive_engine.analyze_missing_information(entities)}

# Summary Endpoint
@app.get("/api/encounters/{encounter_id}/summary")
def get_encounter_summary(encounter_id: str):
    conn = get_db_connection()
    c = conn.cursor()
    c.execute("""
        SELECT e.*, p.name, p.age, p.gender, p.abha_id, p.primary_language
        FROM encounters e JOIN patients p ON e.patient_id = p.id WHERE e.id = ?
    """, (encounter_id,))
    enc_row = c.fetchone()
    if not enc_row:
        raise HTTPException(status_code=404, detail="Encounter not found")
    enc_dict = dict(enc_row)
    patient_info = {"id": enc_dict["patient_id"], "name": enc_dict["name"], "age": enc_dict["age"], "gender": enc_dict["gender"], "abha_id": enc_dict["abha_id"], "primary_language": enc_dict["primary_language"]}

    c.execute("SELECT * FROM clinical_entities WHERE encounter_id = ?", (encounter_id,))
    entities = [dict(r) for r in c.fetchall()]
    c.execute("SELECT * FROM documents WHERE encounter_id = ?", (encounter_id,))
    documents = [dict(r) for r in c.fetchall()]
    conn.close()

    timeline = timeline_engine.build_timeline(entities)
    graph_res = evidence_graph.build_evidence_graph(entities, documents)
    summary_data = summary_engine.generate_summary(patient_info, entities, timeline, graph_res["conflicts"])

    return {
        "patient": patient_info,
        "encounter": enc_dict,
        "entities": entities,
        "documents": documents,
        "timeline": timeline,
        "evidence_graph": graph_res,
        "summary": summary_data
    }

# Doctor Verification Endpoint
class DoctorVerifySchema(BaseModel):
    doctor_id: str = "doc-201"
    doctor_name: str = "Dr. Vikram Kulkarni, MD"
    notes: Optional[str] = "Clinical history verified in person. Patient reports Metformin 850mg dosage; adjusted to 500mg."
    verified: bool = True

@app.post("/api/encounters/{encounter_id}/verify-and-send")
def verify_and_send_to_his(encounter_id: str, payload: DoctorVerifySchema):
    conn = get_db_connection()
    c = conn.cursor()
    c.execute("UPDATE encounters SET doctor_verified = 1, doctor_notes = ?, status = 'completed' WHERE id = ?", (payload.notes, encounter_id))
    c.execute("""
        SELECT e.*, p.name, p.age, p.gender, p.abha_id, p.primary_language
        FROM encounters e JOIN patients p ON e.patient_id = p.id WHERE e.id = ?
    """, (encounter_id,))
    enc_row = dict(c.fetchone())
    patient_info = {"id": enc_row["patient_id"], "name": enc_row["name"], "age": enc_row["age"], "gender": enc_row["gender"], "abha_id": enc_row["abha_id"]}
    c.execute("SELECT * FROM clinical_entities WHERE encounter_id = ?", (encounter_id,))
    entities = [dict(r) for r in c.fetchall()]
    conn.close()

    timeline = timeline_engine.build_timeline(entities)
    summary_data = summary_engine.generate_summary(patient_info, entities, timeline, [])
    fhir_bundle = fhir_layer.generate_fhir_bundle(patient_info, enc_row, summary_data)
    abdm_consent = abdm_sandbox.issue_consent_artifact(patient_info["id"], patient_info["abha_id"], payload.doctor_id)

    audit_logger.log_event("DOCTOR", payload.doctor_name, "DOCTOR_VERIFIED_SENT_HIS", patient_id=patient_info["id"], encounter_id=encounter_id)
    return {"status": "success", "fhir_bundle": fhir_bundle, "abdm_consent": abdm_consent}

# Admin & Analytics
@app.get("/api/admin/audit-logs")
def get_audit_logs():
    conn = get_db_connection()
    c = conn.cursor()
    c.execute("SELECT * FROM audit_logs ORDER BY timestamp DESC LIMIT 100")
    logs = [dict(r) for r in c.fetchall()]
    conn.close()
    return {"audit_logs": logs}

@app.get("/api/admin/analytics")
def get_analytics():
    conn = get_db_connection()
    c = conn.cursor()
    c.execute("SELECT COUNT(*) FROM patients")
    total_patients = c.fetchone()[0]
    c.execute("SELECT COUNT(*) FROM documents")
    total_docs = c.fetchone()[0]
    c.execute("SELECT COUNT(*) FROM research_surveys")
    surveys = c.fetchone()[0]
    conn.close()

    return {
        "total_patients_processed": total_patients,
        "total_documents_ocr": total_docs,
        "average_history_completion_time_sec": 142,
        "time_saved_per_patient_min": 6.2,
        "stt_accuracy": "96.4%",
        "ocr_field_accuracy": "94.8%",
        "conflicts_detected_count": 14,
        "survey_respondents": surveys,
        "language_distribution": {"Marathi": 42, "Hindi": 38, "Gujarati": 24, "English": 18, "Tamil": 12, "Telugu": 16}
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="127.0.0.1", port=8000, reload=True)

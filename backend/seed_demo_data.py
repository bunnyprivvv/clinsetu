import sqlite3
import json
import os
from database import get_db_connection, init_db
from services.speech_engine import speech_engine
from services.ocr_engine import ocr_engine
from services.clinical_nlp import clinical_nlp
from services.timeline_engine import timeline_engine
from services.evidence_graph import evidence_graph
from services.summary_engine import summary_engine

def seed_data():
    init_db()
    conn = get_db_connection()
    cursor = conn.cursor()

    # Clear existing tables for fresh seed
    cursor.execute("DELETE FROM patients;")
    cursor.execute("DELETE FROM encounters;")
    cursor.execute("DELETE FROM documents;")
    cursor.execute("DELETE FROM clinical_entities;")
    cursor.execute("DELETE FROM consents;")
    cursor.execute("DELETE FROM audit_logs;")
    cursor.execute("DELETE FROM research_surveys;")

    # 1. Patient A - Rameshchandra Patil (SIH Demo Spotlight Case)
    patient_a_id = "pat-101"
    cursor.execute("""
        INSERT INTO patients (id, name, age, gender, abha_id, mobile, primary_language, digital_literacy_level)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?);
    """, (patient_a_id, "Rameshchandra Patil", 65, "Male", "91-8823-1049-2094", "+91 98230 11204", "mr", "low"))

    encounter_a_id = "enc-501"
    cursor.execute("""
        INSERT INTO encounters (id, patient_id, chief_complaint_raw, interaction_mode, status, doctor_id)
        VALUES (?, ?, ?, ?, ?, ?);
    """, (encounter_a_id, patient_a_id, "मराठी: मला तीन आठवड्यांपासून छातीत अस्वस्थता जाणवत आहे. मी साखरेची औषधे घेतो पण नाव आठवत नाही.", "voice_touch", "in_progress", "doc-201"))

    # Patient A Spoken Entities
    speech_text = "मला तीन आठवड्यांपासून छातीत अस्वस्थता जाणवत आहे. मी साखरेची ५०० मिग्रॅ गोळी घेतो. BP साठी सुद्धा गोळी घेतो."
    speech_res = speech_engine.process_speech(speech_text, "mr")
    
    # Manually append exact demo entities for Patient A to demonstrate conflict & evidence graph
    entities_a = [
        {
            "id": "ent-1",
            "category": "symptom",
            "entity_name": "Chest Discomfort",
            "entity_value": "Approximately 3 weeks duration, gradual onset",
            "source_type": "patient_speech",
            "source_snippet": "मला तीन आठवड्यांपासून छातीत अस्वस्थता जाणवत आहे (Marathi Speech Transcript 00:04-00:09)",
            "confidence": 0.95,
            "verification_status": "unverified",
            "event_date": "Approximate 3 weeks ago"
        },
        {
            "id": "ent-2",
            "category": "condition",
            "entity_name": "Type 2 Diabetes Mellitus",
            "entity_value": "Reported by patient",
            "source_type": "patient_speech",
            "source_snippet": "मी साखरेची गोळी घेतो (Marathi Speech Transcript)",
            "confidence": 0.92,
            "verification_status": "unverified",
            "event_date": "2021"
        },
        {
            "id": "ent-3",
            "category": "medication",
            "entity_name": "Metformin",
            "entity_value": "Patient reported 500 mg BD",
            "dosage": "500 mg",
            "frequency": "BD",
            "source_type": "patient_speech",
            "source_snippet": "५०० मिग्रॅ गोळी घेतो (Patient verbal statement)",
            "confidence": 0.88,
            "verification_status": "requires_verification",
            "has_conflict": 1,
            "event_date": "Ongoing"
        },
        {
            "id": "ent-4",
            "category": "medication",
            "entity_name": "Metformin",
            "entity_value": "Discharge Summary lists 850 mg BD",
            "dosage": "850 mg",
            "frequency": "BD",
            "source_type": "document:Discharge Summary",
            "source_id": "doc-01",
            "source_snippet": "Rx: Tab Metformin 850mg BD post meals - Hospitalization Discharge Summary 14/06/2025",
            "confidence": 0.96,
            "verification_status": "requires_verification",
            "has_conflict": 1,
            "event_date": "14/06/2025"
        },
        {
            "id": "ent-5",
            "category": "medication",
            "entity_name": "Amlodipine",
            "entity_value": "5 mg OD (Scanned Prescription)",
            "dosage": "5 mg",
            "frequency": "OD",
            "source_type": "document:Prescription",
            "source_id": "doc-02",
            "source_snippet": "Rx: Amlodipine 5mg OD for Hypertension - Scanned OPD Rx 10/01/2025",
            "confidence": 0.94,
            "verification_status": "unverified",
            "event_date": "10/01/2025"
        },
        {
            "id": "ent-6",
            "category": "observation",
            "entity_name": "HbA1c (Glycated Hemoglobin)",
            "entity_value": "8.2 % (Elevated)",
            "source_type": "document:Laboratory Report",
            "source_id": "doc-03",
            "source_snippet": "HbA1c Test Result: 8.2% - Metropolis Pathology 14/06/2025",
            "confidence": 0.98,
            "verification_status": "verified",
            "event_date": "14/06/2025"
        },
        {
            "id": "ent-7",
            "category": "hospitalization",
            "entity_name": "OPD / IPD Hospitalization",
            "entity_value": "Admitted for Acute Chest Evaluation & Glycemic Control",
            "source_type": "document:Discharge Summary",
            "source_id": "doc-01",
            "source_snippet": "Admitted: 10/06/2025, Discharged: 14/06/2025 - Sahyadri Hospital OPD",
            "confidence": 0.97,
            "verification_status": "verified",
            "event_date": "14/06/2025"
        }
    ]

    for e in entities_a:
        cursor.execute("""
            INSERT INTO clinical_entities (id, encounter_id, category, entity_name, entity_value, dosage, frequency, event_date, source_type, source_id, source_snippet, confidence, verification_status, has_conflict)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?);
        """, (e["id"], encounter_a_id, e["category"], e["entity_name"], e.get("entity_value"), e.get("dosage"), e.get("frequency"), e.get("event_date"), e["source_type"], e.get("source_id"), e["source_snippet"], e["confidence"], e["verification_status"], e.get("has_conflict", 0)))

    # Scanned Documents for Patient A
    cursor.execute("""
        INSERT INTO documents (id, encounter_id, document_type, file_name, quality_score, ocr_confidence, is_handwritten, raw_text)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?);
    """, ("doc-01", encounter_a_id, "Discharge Summary", "sahya_discharge_2025.png", 0.95, 0.96, 0, "SAHYADRI HOSPITAL - DISCHARGE SUMMARY\nPatient: Rameshchandra Patil (65M)\nDiagnosis: Type 2 Diabetes Mellitus, Essential Hypertension\nRx: Tab Metformin 850mg BD post meals, Tab Amlodipine 5mg OD\nHbA1c: 8.2% (14/06/2025)"))

    cursor.execute("""
        INSERT INTO documents (id, encounter_id, document_type, file_name, quality_score, ocr_confidence, is_handwritten, raw_text)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?);
    """, ("doc-02", encounter_a_id, "Prescription", "opd_prescription_handwritten.png", 0.88, 0.84, 1, "Rx:\n1. Metformin 500mg BD (Handwritten - low confidence)\n2. Amlodipine 5mg OD\nAdvice: ECG & Cardiac evaluation."))

    cursor.execute("""
        INSERT INTO documents (id, encounter_id, document_type, file_name, quality_score, ocr_confidence, is_handwritten, raw_text)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?);
    """, ("doc-03", encounter_a_id, "Laboratory Report", "blood_report_metropolis.png", 0.97, 0.99, 0, "METROPOLIS HEALTHCARE LAB REPORT\nTest: HbA1c Glycated Hemoglobin\nResult: 8.2%\nReference Range: < 5.7% Normal, > 6.5% Diabetic\nDate: 14/06/2025"))

    # Consent for Patient A
    cursor.execute("""
        INSERT INTO consents (id, patient_id, purpose, granted, language_used)
        VALUES (?, ?, ?, ?, ?);
    """, ("con-101", patient_a_id, "ClinSetu OPD Multimodal History Acquisition & HIS Pre-Consultation Summary", 1, "mr"))

    # Initial Audit Trail
    cursor.execute("""
        INSERT INTO audit_logs (user_role, user_name, action, patient_id, encounter_id, details)
        VALUES (?, ?, ?, ?, ?, ?);
    """, ("PATIENT", "Rameshchandra Patil", "PATIENT_CONSENT_GRANTED", patient_a_id, encounter_a_id, "Granted consent in Marathi for pre-consultation processing"))

    cursor.execute("""
        INSERT INTO audit_logs (user_role, user_name, action, patient_id, encounter_id, details)
        VALUES (?, ?, ?, ?, ?, ?);
    """, ("PATIENT", "Rameshchandra Patil", "PATIENT_VOICE_CAPTURE_COMPLETED", patient_a_id, encounter_a_id, "Spoke natural history in Marathi. STT processing completed."))

    cursor.execute("""
        INSERT INTO audit_logs (user_role, user_name, action, patient_id, encounter_id, details)
        VALUES (?, ?, ?, ?, ?, ?);
    """, ("PATIENT", "Rameshchandra Patil", "DOCUMENT_SCAN_COMPLETED", patient_a_id, encounter_a_id, "Scanned 3 medical documents: Discharge Summary, Prescription, Blood Report."))

    # 2. Seed Primary Research Surveys (200 Patients, 30 Doctors)
    modes = ["Voice", "Voice + Touch", "Touchscreen"]
    langs = ["hi", "mr", "gu", "ta", "te", "en"]
    for i in range(1, 151):
        cursor.execute("""
            INSERT INTO research_surveys (id, respondent_type, language, paper_records_count, difficulty_level, preferred_mode, perceived_trust)
            VALUES (?, ?, ?, ?, ?, ?, ?);
        """, (f"surv-pat-{i}", "Patient", langs[i % len(langs)], (i % 6) + 1, (i % 5) + 1, modes[i % len(modes)], 4 + (i % 2)))

    for d in range(1, 31):
        cursor.execute("""
            INSERT INTO research_surveys (id, respondent_type, language, paper_records_count, difficulty_level, preferred_mode, perceived_trust)
            VALUES (?, ?, ?, ?, ?, ?, ?);
        """, (f"surv-doc-{d}", "Doctor", "en", 0, 4, "Physician Summary + Evidence", 5))

    conn.commit()
    conn.close()
    print("ClinSetu Seed Data populated successfully.")

if __name__ == "__main__":
    seed_data()

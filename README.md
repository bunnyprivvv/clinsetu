# ClinSetu: Multimodal Pre-Consultation Clinical Intelligence Platform

> **Subtitle**: *"Connecting every patient story to better clinical care."*  
> **SIH 2026 Problem Statement Solution** • Healthcare Interoperability & Clinical AI

---

## 1. Problem Statement & Core Differentiation

### The Problem
Patients arriving at hospital OPDs (especially elderly, low digital literacy, or regional language speakers) carry physical paper medical documents (prescriptions, discharge summaries, lab reports) and struggle to articulate their complete medical history before entering the consultation room. Doctors spend valuable consultation time manually reading paper records or typing basic history instead of delivering clinical care.

### Existing Solutions vs. ClinSetu
- **DRiefcase / Eka Care**: Focus primarily on digital medical record storage, prescription scanning, and ABHA linking.
- **ABDM Ecosystem**: Provides digital health identity and consent-based health record sharing standards.

> [!IMPORTANT]
> **ClinSetu's Core Differentiator**
> ClinSetu does **NOT** differentiate by claiming *"we digitize medical records."*  
> Instead, ClinSetu solves the hospital's pre-consultation clinical information bottleneck by combining **patient-generated history**, **natural voice interaction**, **guided touchscreen interaction**, **physical document intelligence**, **temporal reconstruction**, **evidence-linked clinical structuring**, **missing-information detection**, and **physician-ready summarization** into **one unified workflow** before the patient enters the consultation room.

---

## 2. Four Primary User Roles

1. **Patient App / Kiosk**:
   - Designed for low digital literacy, elderly patients, first-time OPD visitors without smartphones.
   - Supports 10 regional Indian languages (Hindi, Marathi, Gujarati, Tamil, Telugu, Kannada, Malayalam, Odia, Bengali, English).
   - Audio guidance, large touch targets, natural voice history capture, and physical document scanner.
2. **Doctor Dashboard**:
   - Concise, evidence-linked clinical history summary (HPI, PMH, Meds, Allergies, Labs, Previous Hospitalizations).
   - Interactive chronological timeline (2019–2026).
   - Automatic Medication Conflict & Discrepancy Alerting (e.g. Patient statement Metformin 500mg vs Scanned Discharge Summary 850mg).
   - Human-in-the-loop *"Verify & Send"* gate to export structured FHIR R4 JSON to Hospital Information Systems (HIS).
3. **OPD Staff / Nurse View**:
   - Live OPD Queue monitor, completion status tracking, and patient onboarding assistance.
4. **Hospital Administrator & Analytics**:
   - OPD throughput metrics, average history completion time (reduced from 8.5 min to 2.3 min), AI extraction accuracy metrics, and DISHA/HIPAA compliance audit log viewer.

---

## 3. Core System Architecture

```
                          ┌────────────────────────────────────────────────────────┐
                          │                   PATIENT APPLICATION                  │
                          │   (Voice STT / Touch Guided UI / Document Scan UI)     │
                          └───────────────────────────┬────────────────────────────┘
                                                      │
                                                      ▼
                          ┌────────────────────────────────────────────────────────┐
                          │                 CLINSETU BACKEND API                   │
                          │                 (FastAPI + SQLite/Postgres)            │
                          └───────┬───────────────────┬───────────────────┬────────┘
                                  │                   │                   │
                                  ▼                   ▼                   ▼
┌──────────────────────────────────┐ ┌──────────────────────────┐ ┌───────────────────────────┐
│     AI / MEDICAL NLP PIPELINE    │ │   TEMPORAL & EVIDENCE    │ │   INTEROPERABILITY LAYER  │
│ - STT & Language Detection       │ │ - Date Reconstruction    │ │ - Mock FHIR Resources     │
│ - Document Intelligence / OCR    │ │ - Evidence Linking Graph │ │ - ABDM Sandbox Manager    │
│ - Entity Extraction & Conflict   │ │ - Physician Summarizer   │ │ - Audit Trail Logger      │
│ - Adaptive Question Engine       │ │                          │ │                           │
└──────────────────────────────────┘ └──────────────────────────┘ └───────────────────────────┘
                                                      │
                                                      ▼
                          ┌────────────────────────────────────────────────────────┐
                          │                   DOCTOR DASHBOARD                     │
                          │  (Concise HPI, Evidence Tracer, Conflict Review, Send) │
                          └────────────────────────────────────────────────────────┘
```

---

## 4. SIH 3-Minute Live Presentation Storyline (Scenes 1 to 13)

ClinSetu includes a built-in **3-Minute SIH Demo Bar** allowing judges to step through the complete workflow:
- **Scene 1**: Elderly patient (Rameshchandra Patil, 65M) arrives at OPD with physical paper records.
- **Scene 2**: Patient selects Marathi / Hindi regional prompt.
- **Scene 3**: Patient speaks naturally about chest discomfort & medications.
- **Scene 4**: Adaptive Question Engine identifies missing medication dosage & asks follow-up.
- **Scene 5**: Patient scans 3 physical paper records (Discharge Summary, OPD Prescription, Blood Report).
- **Scene 6**: OCR classifies documents & extracts medical entities + dates.
- **Scene 7**: Unified chronological timeline (2019-2026) reconstructed.
- **Scene 8**: Conflict Engine detects Metformin 500mg (verbal) vs 850mg (scanned document).
- **Scene 9**: Doctor reviews evidence-linked summary & interactive timeline.
- **Scene 10**: Doctor verifies & adjusts dosage based on patient interview.
- **Scene 11**: Doctor clicks *"Verify & Send"* human-in-the-loop gate.
- **Scene 12**: Mock FHIR REST bundle generated & sent to hospital system.
- **Scene 13**: ABDM consent-based health record transaction completed.

---

## 5. Getting Started & Running Locally

### Backend Setup (FastAPI + Python 3.11)
```bash
cd backend
python seed_demo_data.py
python -m uvicorn main:app --host 127.0.0.1 --port 8000
```
API Documentation available at: `http://127.0.0.1:8000/docs`

### Frontend Setup (Vite + React)
```bash
cd frontend
npm install
npm run dev
```
Access Frontend Kiosk & Doctor Dashboard at: `http://127.0.0.1:3000`

---

## 6. Running Unit Tests
```bash
cd backend
python tests/test_clinsetu.py
```

---

## 7. Safety & Ethical Disclaimers

> [!CAUTION]
> **Non-Diagnostic Safety Protocol**
> ClinSetu is an information structuring and documentation system. It **never** diagnoses patients, prescribes medication, or replaces clinical judgment. All AI-generated outputs display:  
> *"AI-generated documentation. Clinician verification required."*

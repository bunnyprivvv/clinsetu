import sqlite3
import json
import os
from datetime import datetime

DB_PATH = os.path.join(os.path.dirname(__file__), "clinsetu.db")

def get_db_connection():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    conn = get_db_connection()
    cursor = conn.cursor()

    # Patients Table
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS patients (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        age INTEGER,
        gender TEXT,
        abha_id TEXT,
        mobile TEXT,
        primary_language TEXT DEFAULT 'hi',
        digital_literacy_level TEXT DEFAULT 'low',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    """)

    # Encounters / Visits Table
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS encounters (
        id TEXT PRIMARY KEY,
        patient_id TEXT NOT NULL,
        chief_complaint_raw TEXT,
        interaction_mode TEXT DEFAULT 'voice_touch',
        status TEXT DEFAULT 'in_progress',
        completion_time_sec INTEGER DEFAULT 0,
        doctor_id TEXT,
        doctor_notes TEXT,
        doctor_verified INTEGER DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY(patient_id) REFERENCES patients(id)
    );
    """)

    # Documents Table
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS documents (
        id TEXT PRIMARY KEY,
        encounter_id TEXT NOT NULL,
        document_type TEXT NOT NULL,
        file_name TEXT,
        file_path TEXT,
        quality_score REAL,
        ocr_confidence REAL,
        is_handwritten INTEGER DEFAULT 0,
        raw_text TEXT,
        bounding_boxes_json TEXT,
        uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY(encounter_id) REFERENCES encounters(id)
    );
    """)

    # Clinical Entities Table
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS clinical_entities (
        id TEXT PRIMARY KEY,
        encounter_id TEXT NOT NULL,
        category TEXT NOT NULL,
        entity_name TEXT NOT NULL,
        entity_value TEXT,
        dosage TEXT,
        frequency TEXT,
        event_date TEXT,
        is_approximate_date INTEGER DEFAULT 0,
        source_type TEXT NOT NULL,
        source_id TEXT,
        source_snippet TEXT,
        confidence REAL DEFAULT 0.9,
        verification_status TEXT DEFAULT 'unverified',
        has_conflict INTEGER DEFAULT 0,
        conflict_details TEXT,
        FOREIGN KEY(encounter_id) REFERENCES encounters(id)
    );
    """)

    # Consents Table
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS consents (
        id TEXT PRIMARY KEY,
        patient_id TEXT NOT NULL,
        purpose TEXT NOT NULL,
        granted INTEGER DEFAULT 1,
        language_used TEXT DEFAULT 'hi',
        granted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        valid_until TIMESTAMP,
        metadata_json TEXT
    );
    """)

    # Audit Logs Table
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS audit_logs (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        user_role TEXT NOT NULL,
        user_name TEXT NOT NULL,
        action TEXT NOT NULL,
        patient_id TEXT,
        encounter_id TEXT,
        resource_accessed TEXT,
        details TEXT
    );
    """)

    # Competitor & Research Survey Data Table
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS research_surveys (
        id TEXT PRIMARY KEY,
        respondent_type TEXT NOT NULL,
        language TEXT,
        paper_records_count INTEGER,
        difficulty_level INTEGER,
        preferred_mode TEXT,
        perceived_trust INTEGER,
        comments TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    """)

    conn.commit()
    conn.close()
    print("ClinSetu SQLite Database initialized successfully.")

if __name__ == "__main__":
    init_db()

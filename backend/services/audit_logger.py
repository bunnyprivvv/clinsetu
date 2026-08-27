from database import get_db_connection
from typing import Dict, Any

class AuditLogger:
    """
    HIPAA / DISHA compliant Audit Trail Logger.
    Records every security event, patient consent grant, document view, doctor edit, and HIS transfer.
    """

    def log_event(self, role: str, name: str, action: str, patient_id: str = None, encounter_id: str = None, resource: str = None, details: str = None):
        try:
            conn = get_db_connection()
            cursor = conn.cursor()
            cursor.execute("""
                INSERT INTO audit_logs (user_role, user_name, action, patient_id, encounter_id, resource_accessed, details)
                VALUES (?, ?, ?, ?, ?, ?, ?)
            """, (role, name, action, patient_id, encounter_id, resource, details))
            conn.commit()
            conn.close()
        except Exception as e:
            print(f"Audit Log error: {e}")

audit_logger = AuditLogger()

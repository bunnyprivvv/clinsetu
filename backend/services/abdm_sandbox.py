from typing import Dict, Any
from datetime import datetime

class ABDMSandboxService:
    """
    ABDM Integration Sandbox & Mock Integration.
    Demonstrates conceptual consent-based health record sharing, ABHA linking,
    and ABDM M1/M2/M3 workflow architecture.
    """

    def generate_abha_credentials(self, mobile_or_aadhaar: str) -> Dict[str, Any]:
        return {
            "abha_number": "91-8823-1049-2094",
            "abha_address": "patient.ramesh@abdm",
            "name": "Rameshchandra Patil",
            "gender": "M",
            "date_of_birth": "1961-04-12",
            "status": "ACTIVE_LINKED",
            "abdm_sandbox_mode": True,
            "verification_type": "OTP_SIMULATED_DEMO"
        }

    def issue_consent_artifact(self, patient_id: str, abha_id: str, doctor_id: str) -> Dict[str, Any]:
        consent_id = f"abdm-consent-{datetime.now().strftime('%Y%m%d%H%M%S')}"
        return {
            "consent_id": consent_id,
            "patient_abha": abha_id,
            "purpose": {"code": "CAREMGT", "text": "OPD Pre-Consultation History Acquisition"},
            "hi_types": ["Prescription", "DischargeSummary", "DiagnosticReport", "OPConsultation"],
            "permission": {
                "access_mode": "VIEW",
                "date_range": {"from": "2019-01-01", "to": datetime.now().strftime("%Y-%m-%d")},
                "data_erase_at": "2026-12-31T23:59:59Z"
            },
            "status": "GRANTED",
            "signature": "DIGITAL_SIGNATURE_ABDM_SANDBOX_MOCK"
        }

abdm_sandbox = ABDMSandboxService()

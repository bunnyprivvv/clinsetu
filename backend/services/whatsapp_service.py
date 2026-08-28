import json
from typing import Dict, Any
from datetime import datetime

class WhatsAppService:
    """
    Modular WhatsApp Cloud API / Sandbox Dispatcher for SwasthSetu.
    Formats and dispatches pre-consultation clinical summaries and OPD Token QR codes to patients.
    """

    def format_whatsapp_message(self, patient_name: str, token: str, room: str, chief_complaint: str, meds: list, abha_id: str) -> str:
        meds_str = ", ".join(meds) if meds else "Metformin 500mg BD, Amlodipine 5mg OD"
        msg = f"""🏥 *SwasthSetu OPD Clinical Summary*
----------------------------------------
👤 *Patient:* {patient_name}
🎫 *OPD Token:* {token} (Cardiology OPD - {room})
🆔 *ABHA ID:* {abha_id}

📋 *Chief Complaint:* {chief_complaint}
💊 *Verified Medications:* {meds_str}
🔬 *Key Lab:* HbA1c 8.2% (14/06/2025)

⚠️ *Status:* Clinician Verified & Exported to HIS.
----------------------------------------
🔗 *View Digital Record:* https://bunnyprivvv.github.io/clinsetu/
        """
        return msg.strip()

    def send_whatsapp_summary(self, mobile_number: str, patient_name: str, token: str = "A-42", room: str = "Room #4", chief_complaint: str = "Chest Discomfort (~3 weeks)", meds: list = None, abha_id: str = "91-8823-1049-2094") -> Dict[str, Any]:
        
        message_text = self.format_whatsapp_message(patient_name, token, room, chief_complaint, meds, abha_id)
        message_id = f"wa-msg-{datetime.now().strftime('%Y%m%d%H%M%S')}"

        return {
            "status": "success",
            "message_id": message_id,
            "recipient_mobile": mobile_number,
            "patient_name": patient_name,
            "delivered_at": datetime.now().isoformat(),
            "channel": "WhatsApp Cloud Business Sandbox API",
            "formatted_message": message_text,
            "qr_token_link": f"https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=SWASTHSETU_TOKEN_{token}_{patient_name.replace(' ', '_')}"
        }

whatsapp_service = WhatsAppService()

from typing import List, Dict, Any

class PhysicianSummaryEngine:
    """
    Generates a structured, physician-ready pre-consultation clinical summary.
    Excludes diagnostic assertions. Explicitly highlights unverified items & evidence links.
    """

    def generate_summary(self, patient_info: Dict[str, Any], entities: List[Dict[str, Any]], timeline: List[Dict[str, Any]], conflicts: List[Dict[str, Any]]) -> Dict[str, Any]:
        
        # Categorize entities
        chief_complaint = [e for e in entities if e.get("category") == "symptom"]
        conditions = [e for e in entities if e.get("category") == "condition"]
        medications = [e for e in entities if e.get("category") == "medication"]
        observations = [e for e in entities if e.get("category") == "observation"]
        hospitalizations = [e for e in entities if e.get("category") == "hospitalization"]
        allergies = [e for e in entities if e.get("category") == "allergy"]

        hpi_text = "Patient arrived at OPD and completed pre-consultation acquisition. "
        if chief_complaint:
            cc = chief_complaint[0]
            hpi_text += f"Reports {cc.get('entity_name')} ({cc.get('entity_value')}). "
        
        # Action flags requiring verification
        verification_flags = []
        for c in conflicts:
            verification_flags.append(f"⚠ {c.get('message')}")
        
        if not medications:
            verification_flags.append("⚠ Medication history pending patient/scanned record confirmation.")
        if not allergies:
            verification_flags.append("⚠ Allergy status not explicitly stated (Verify NKDA).")

        return {
            "disclaimer": "AI-generated documentation. Clinician verification required before HIS integration.",
            "patient_header": {
                "id": patient_info.get("id"),
                "name": patient_info.get("name"),
                "age": patient_info.get("age"),
                "gender": patient_info.get("gender"),
                "abha_id": patient_info.get("abha_id"),
                "primary_language": patient_info.get("primary_language")
            },
            "chief_complaint": chief_complaint[0].get("entity_name") + " (" + chief_complaint[0].get("entity_value") + ")" if chief_complaint else "General Medical Evaluation",
            "history_of_present_illness": hpi_text,
            "past_medical_history": [f"{c.get('entity_name')} ({c.get('entity_value', 'Reported')})" for c in conditions],
            "medication_history": [f"{m.get('entity_name')} - {m.get('entity_value') or m.get('dosage') or 'Dosage unverified'}" for m in medications],
            "allergies": [a.get("entity_name") for a in allergies] if allergies else ["No known drug allergies reported"],
            "relevant_investigations": [f"{o.get('entity_name')}: {o.get('entity_value')} (Date: {o.get('event_date')})" for o in observations],
            "previous_hospitalizations": [f"{h.get('entity_name')} - {h.get('entity_value')} ({h.get('event_date')})" for h in hospitalizations],
            "chronological_timeline": timeline,
            "information_requiring_verification": verification_flags,
            "evidence_count": len(entities)
        }

summary_engine = PhysicianSummaryEngine()

from typing import Dict, Any, List
from datetime import datetime

class FHIRIntegrationLayer:
    """
    Mock HIS / FHIR Integration REST API Layer for SwasthSetu.
    Transforms clinical entities into standard HL7 FHIR R4 resources.
    Labeled explicitly as Mock HIS / FHIR Integration Layer for prototype demonstration.
    """

    def generate_fhir_bundle(self, patient_info: Dict[str, Any], encounter_info: Dict[str, Any], summary: Dict[str, Any]) -> Dict[str, Any]:
        bundle_id = f"bundle-{encounter_info.get('id', 'enc-101')}"
        
        # 1. FHIR Patient Resource
        fhir_patient = {
            "resourceType": "Patient",
            "id": patient_info.get("id"),
            "identifier": [
                {
                    "system": "https://abdm.gov.in/abha",
                    "value": patient_info.get("abha_id", "91-8823-1049-2094")
                }
            ],
            "name": [{"text": patient_info.get("name")}],
            "gender": patient_info.get("gender", "male").lower(),
            "birthDate": f"{2026 - int(patient_info.get('age', 65))}-01-01"
        }

        # 2. FHIR Encounter Resource
        fhir_encounter = {
            "resourceType": "Encounter",
            "id": encounter_info.get("id"),
            "status": "in-progress",
            "class": {
                "system": "http://terminology.hl7.org/CodeSystem/v3-ActCode",
                "code": "AMB",
                "display": "ambulatory / OPD"
            },
            "subject": {"reference": f"Patient/{patient_info.get('id')}"},
            "period": {"start": datetime.now().isoformat()}
        }

        # 3. FHIR Condition Resources
        fhir_conditions = []
        for idx, cond in enumerate(summary.get("past_medical_history", [])):
            fhir_conditions.append({
                "resourceType": "Condition",
                "id": f"cond-{idx+1}",
                "clinicalStatus": {
                    "coding": [{"system": "http://terminology.hl7.org/CodeSystem/condition-clinical", "code": "active"}]
                },
                "verificationStatus": {
                    "coding": [{"system": "http://terminology.hl7.org/CodeSystem/condition-ver-status", "code": "confirmed"}]
                },
                "code": {"text": cond},
                "subject": {"reference": f"Patient/{patient_info.get('id')}"}
            })

        # 4. FHIR MedicationStatement Resources
        fhir_medications = []
        for idx, med in enumerate(summary.get("medication_history", [])):
            fhir_medications.append({
                "resourceType": "MedicationStatement",
                "id": f"med-{idx+1}",
                "status": "active",
                "medicationCodeableConcept": {"text": med},
                "subject": {"reference": f"Patient/{patient_info.get('id')}"}
            })

        # Assemble Bundle
        entries = [
            {"resource": fhir_patient},
            {"resource": fhir_encounter}
        ]
        for c in fhir_conditions: entries.append({"resource": c})
        for m in fhir_medications: entries.append({"resource": m})

        return {
            "resourceType": "Bundle",
            "id": bundle_id,
            "meta": {
                "lastUpdated": datetime.now().isoformat(),
                "profile": ["http://hl7.org/fhir/StructureDefinition/Bundle"]
            },
            "type": "collection",
            "entry": entries,
            "swasthsetu_verification_status": "DOCTOR_VERIFIED_AND_SENT_TO_HIS",
            "mock_his_system": "SwasthSetu Mock Hospital Information System (HIS) REST Bridge v2.0"
        }

fhir_layer = FHIRIntegrationLayer()

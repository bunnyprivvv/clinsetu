from typing import List, Dict, Any

class AdaptiveQuestionEngine:
    """
    Identifies missing or uncertain clinical fields from current patient history state
    and dynamically generates brief, targeted questions instead of long questionnaires.
    """

    def analyze_missing_information(self, entities: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
        questions = []
        
        has_allergy_info = any(e.get("category") == "allergy" for e in entities)
        has_med_dosage = any(e.get("category") == "medication" and e.get("dosage") for e in entities)
        unspecified_meds = [e for e in entities if e.get("category") == "medication" and "Unspecified" in e.get("entity_name", "")]

        # 1. Missing Medication Dosage Question
        if unspecified_meds:
            questions.append({
                "field": "medication_dosage",
                "importance": "high",
                "question_text": "You mentioned taking BP/Diabetes medicine. Do you know the exact name or dosage of the tablet?",
                "options": [
                    "I have the physical prescription paper / strip to scan",
                    "It's Metformin 500mg or 850mg",
                    "I don't remember the exact dosage"
                ],
                "flag": "WARNING: Medication name and dosage require clinician verification."
            })

        # 2. Missing Allergy History Question
        if not has_allergy_info:
            questions.append({
                "field": "allergies",
                "importance": "medium",
                "question_text": "Do you have any known allergies to medicines, foods, or injection contrast?",
                "options": [
                    "No known drug allergies (NKDA)",
                    "Yes, allergic to Sulfa / Penicillin",
                    "Not sure"
                ],
                "flag": "NOTICE: Allergy status not yet explicitly reported."
            })

        # 3. Symptom Onset Clarification
        symptoms = [e for e in entities if e.get("category") == "symptom"]
        for s in symptoms:
            if "Unspecified" in str(s.get("entity_value")):
                questions.append({
                    "field": "symptom_onset",
                    "importance": "high",
                    "question_text": f"For your {s.get('entity_name')}, does the pain happen during physical activity or after eating?",
                    "options": [
                        "Triggers during walking/exertion",
                        "Triggers after meals",
                        "Continuous dull ache",
                        "Random sharp episodes"
                    ],
                    "flag": "CLARIFICATION: Symptom trigger details needed for HPI."
                })

        return questions

adaptive_engine = AdaptiveQuestionEngine()

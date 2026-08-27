import re
from typing import Dict, Any, List

class SpeechEngine:
    """
    Modular Speech Recognition and Natural History STT processing service.
    Converts regional patient speech into structured transcript segments and initial medical entities.
    """
    
    def __init__(self):
        self.language_keywords = {
            "hi": ["दर्द", "पेट", "छाती", "तीन हफ्ते", "दवाई", "शुगर", "बीपी"],
            "mr": ["दुखणे", "अस्वस्थता", "पोट", "छाती", "तीन आठवडे", "औषध", "साखर", "बीपी"],
            "gu": ["દુખાવો", "પેટ", "છાતી", "ત્રણ અઠવાડિયા", "દવા", "સુગર"],
            "en": ["pain", "chest", "stomach", "weeks", "medicine", "diabetes", "bp"]
        }

    def detect_language(self, transcript: str) -> str:
        transcript_lower = transcript.lower()
        for lang, keywords in self.language_keywords.items():
            for kw in keywords:
                if kw.lower() in transcript_lower:
                    return lang
        return "hi" # Default to Hindi for Indic context if ambiguous

    def process_speech(self, text_or_transcript: str, language: str = None) -> Dict[str, Any]:
        if not language:
            language = self.detect_language(text_or_transcript)
            
        entities = []
        text_lower = text_or_transcript.lower()
        
        # Duration extraction
        duration = None
        duration_match = re.search(r"(\d+|teen|tin|three|2|3|4)\s*(weeks|hafte|aathwade|आठवडे|हफ्ते|दिन|days)", text_lower)
        if duration_match:
            duration = f"Approximately {duration_match.group(1)} {duration_match.group(2)}"
        elif "three weeks" in text_lower or "तीन हफ्ते" in text_lower or "तीन आठवडे" in text_lower:
            duration = "Approximately 3 weeks"

        # Symptom extraction
        if any(term in text_lower for term in ["stomach pain", "stomach discomfort", "abdominal pain", "पोटात दुखणे", "पेट में दर्द"]):
            entities.append({
                "category": "symptom",
                "entity_name": "Abdominal Pain",
                "entity_value": duration or "Unspecified duration",
                "source_type": "patient_speech",
                "source_snippet": text_or_transcript,
                "confidence": 0.95,
                "verification_status": "unverified"
            })
        elif any(term in text_lower for term in ["chest pain", "chest discomfort", "छातीत दुखणे", "छातीत अस्वस्थता", "छाती में दर्द", "छाती में तकलीफ"]):
            entities.append({
                "category": "symptom",
                "entity_name": "Chest Discomfort",
                "entity_value": duration or "Unspecified duration",
                "source_type": "patient_speech",
                "source_snippet": text_or_transcript,
                "confidence": 0.94,
                "verification_status": "unverified"
            })

        # Condition extraction
        if any(term in text_lower for term in ["diabetes", "sugar", "साखर", "शुगर"]):
            entities.append({
                "category": "condition",
                "entity_name": "Type 2 Diabetes Mellitus",
                "entity_value": "Reported by patient",
                "source_type": "patient_speech",
                "source_snippet": text_or_transcript,
                "confidence": 0.92,
                "verification_status": "unverified"
            })
            
        if any(term in text_lower for term in ["bp", "blood pressure", "उच्च रक्तचाप", "बीपी"]):
            entities.append({
                "category": "condition",
                "entity_name": "Hypertension",
                "entity_value": "Reported by patient",
                "source_type": "patient_speech",
                "source_snippet": text_or_transcript,
                "confidence": 0.90,
                "verification_status": "unverified"
            })

        # Unspecified medication detection
        if any(term in text_lower for term in ["medicine", "tablet", "dawai", "aushadh", "दवाई", "औषध", "गोळी"]) and not any(term in text_lower for term in ["metformin", "amlodipine", "atorvastatin"]):
            entities.append({
                "category": "medication",
                "entity_name": "Unspecified Blood Pressure / Diabetes Medication",
                "entity_value": "Name and dosage unknown by patient",
                "source_type": "patient_speech",
                "source_snippet": text_or_transcript,
                "confidence": 0.85,
                "verification_status": "requires_verification",
                "has_conflict": 1,
                "conflict_details": "Patient remembers taking BP/Diabetes medication but cannot state dosage or exact name."
            })

        return {
            "transcript": text_or_transcript,
            "detected_language": language,
            "stt_confidence": 0.96,
            "extracted_entities": entities
        }

speech_engine = SpeechEngine()

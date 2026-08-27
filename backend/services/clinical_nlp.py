from typing import List, Dict, Any

class ClinicalNLPEngine:
    """
    Normalizes medical terms (ICD-10 / SNOMED CT inspired) and standardizes clinical entities.
    Preserves original patient statement alongside normalized concept representation.
    """

    NORMALIZATION_MAP = {
        "abdominal pain": {"code": "R10.9", "display": "Abdominal pain, unspecified"},
        "chest discomfort": {"code": "R07.9", "display": "Chest pain, unspecified"},
        "type 2 diabetes mellitus": {"code": "E11", "display": "Type 2 diabetes mellitus"},
        "hypertension": {"code": "I10", "display": "Essential (primary) hypertension"},
        "metformin": {"code": "6809", "display": "Metformin hydrochloride"},
        "amlodipine": {"code": "17767", "display": "Amlodipine besylate"},
        "hba1c": {"code": "4548-4", "display": "Hemoglobin A1c/Hemoglobin.total in Blood"}
    }

    def normalize_entity(self, entity: Dict[str, Any]) -> Dict[str, Any]:
        raw_name = entity.get("entity_name", "").lower()
        normalized_info = self.NORMALIZATION_MAP.get(raw_name, {"code": "UNCORRELATED", "display": entity.get("entity_name")})
        
        entity["normalized_code"] = normalized_info["code"]
        entity["normalized_name"] = normalized_info["display"]
        return entity

    def normalize_batch(self, entities: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
        return [self.normalize_entity(e) for e in entities]

clinical_nlp = ClinicalNLPEngine()

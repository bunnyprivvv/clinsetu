import unittest
import sys
import os

# Add parent dir to path
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from services.speech_engine import speech_engine
from services.ocr_engine import ocr_engine
from services.timeline_engine import timeline_engine
from services.evidence_graph import evidence_graph
from services.summary_engine import summary_engine
from services.fhir_layer import fhir_layer

class TestClinSetuBackend(unittest.TestCase):

    def test_speech_processing(self):
        res = speech_engine.process_speech("मला तीन आठवड्यांपासून छातीत अस्वस्थता जाणवत आहे.", "mr")
        self.assertEqual(res["detected_language"], "mr")
        self.assertTrue(len(res["extracted_entities"]) > 0)

    def test_ocr_classification(self):
        text = "SAHYADRI HOSPITAL - DISCHARGE SUMMARY\nRx: Tab Metformin 850mg BD"
        doc_type = ocr_engine.classify_document(text)
        self.assertEqual(doc_type, "Discharge Summary")
        
        entities = ocr_engine.extract_document_entities(text, "doc-01", doc_type)
        self.assertTrue(any(e["entity_name"] == "Metformin" for e in entities))

    def test_conflict_detection(self):
        entities = [
            {"entity_name": "Metformin", "dosage": "500 mg", "source_type": "patient_speech"},
            {"entity_name": "Metformin", "dosage": "850 mg", "source_type": "document:Discharge Summary"}
        ]
        conflicts = evidence_graph.detect_conflicts(entities)
        self.assertTrue(len(conflicts) > 0)
        self.assertEqual(conflicts[0]["conflict_type"], "MEDICATION_DOSAGE_MISMATCH")

    def test_fhir_export(self):
        patient_info = {"id": "pat-101", "name": "Rameshchandra Patil", "age": 65, "gender": "male", "abha_id": "91-8823-1049-2094"}
        enc_info = {"id": "enc-501"}
        summary = {"past_medical_history": ["Type 2 Diabetes Mellitus"], "medication_history": ["Metformin 500mg BD"]}
        
        bundle = fhir_layer.generate_fhir_bundle(patient_info, enc_info, summary)
        self.assertEqual(bundle["resourceType"], "Bundle")
        self.assertTrue(len(bundle["entry"]) >= 2)

if __name__ == "__main__":
    unittest.main()

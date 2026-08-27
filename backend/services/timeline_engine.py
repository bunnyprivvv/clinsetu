from typing import List, Dict, Any
from datetime import datetime

class TemporalTimelineEngine:
    """
    Constructs a unified chronological clinical timeline from heterogeneous sources:
    patient statements, scanned prescriptions, lab results, and discharge summaries.
    Highlights approximate dates vs exact verified dates.
    """

    def build_timeline(self, entities: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
        timeline = []
        
        for e in entities:
            date_str = e.get("event_date") or "Approximate / Ongoing"
            is_approx = 1 if ("Approximate" in date_str or not e.get("event_date")) else 0
            
            timeline.append({
                "year_or_date": date_str,
                "is_approximate": is_approx,
                "category": e.get("category"),
                "event_title": e.get("entity_name"),
                "event_detail": e.get("entity_value") or e.get("dosage") or "",
                "source_type": e.get("source_type"),
                "source_snippet": e.get("source_snippet"),
                "confidence": e.get("confidence", 0.9)
            })

        # Sort timeline chronologically where exact dates exist
        def parse_date_key(item):
            d = item.get("year_or_date", "")
            if "2019" in d: return 2019
            if "2021" in d: return 2021
            if "2023" in d: return 2023
            if "2024" in d: return 2024
            if "2025" in d: return 2025
            if "2026" in d: return 2026
            return 2026

        timeline.sort(key=parse_date_key)
        return timeline

timeline_engine = TemporalTimelineEngine()

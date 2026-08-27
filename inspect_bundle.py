import re

path = r'C:\Users\shagu\.gemini\antigravity\brain\07cdfca4-2aee-48fb-9c81-4813831be21a\.system_generated\steps\244\content.md'
with open(path, 'r', encoding='utf-8', errors='ignore') as f:
    text = f.read()

# Find JSX elements, headings, text strings, tabs, components
strings = re.findall(r'"([^"]{4,60})"', text)
unique_strings = list(dict.fromkeys(strings))

print("=== FOUND UI STRINGS & LABELS ===")
for s in unique_strings:
    if any(k in s for k in ["Patient", "Doctor", "OPD", "Kiosk", "Voice", "Scan", "Summary", "Timeline", "Consent", "Language", "ABHA", "HIS", "FHIR", "Nurse", "Admin", "Research", "Competitor", "MediKiosk"]):
        print("-", s)

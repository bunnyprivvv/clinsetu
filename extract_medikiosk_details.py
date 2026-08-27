import re
import json

path = r'C:\Users\shagu\.antigravity\clinsetu\inspect_bundle.py'
bundle_path = r'C:\Users\shagu\.gemini\antigravity\brain\07cdfca4-2aee-48fb-9c81-4813831be21a\.system_generated\steps\244\content.md'

with open(bundle_path, 'r', encoding='utf-8', errors='ignore') as f:
    code = f.read()

# Extract object structures, questions, red flags, sample patients
questions = re.findall(r'\{[^{}]*id:[^{}]*question[^{}]*\}', code)
print(f"Found {len(questions)} questions")
for q in questions[:10]:
    print("--- QUESTION ---")
    print(q)

patients = re.findall(r'\{[^{}]*name:[^{}]*abha[^{}]*\}', code)
print(f"\nFound {len(patients)} patient structures")
for p in patients[:5]:
    print("--- PATIENT ---")
    print(p)

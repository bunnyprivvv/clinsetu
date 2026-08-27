import re

path = r'C:\Users\shagu\.gemini\antigravity\brain\07cdfca4-2aee-48fb-9c81-4813831be21a\.system_generated\steps\256\content.md'
with open(path, 'r', encoding='utf-8', errors='ignore') as f:
    text = f.read()

# Extract key CSS variables, colors, font families
colors = re.findall(r'#[0-9a-fA-F]{3,8}|rgb\([^)]+\)|hsl\([^)]+\)', text)
unique_colors = list(dict.fromkeys(colors))[:30]

print("=== MEDIKIOSK CSS COLOR PALETTE ===")
for c in unique_colors:
    print(c)

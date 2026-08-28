import os

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
UPLOADS_DIR = os.path.join(BASE_DIR, "uploads")
os.makedirs(UPLOADS_DIR, exist_ok=True)

SUPPORTED_LANGUAGES = {
    "hi": {"name": "Hindi", "native": "हिंदी", "status": "production"},
    "mr": {"name": "Marathi", "native": "मराठी", "status": "production"},
    "gu": {"name": "Gujarati", "native": "ગુંજરાતી", "status": "production"},
    "ta": {"name": "Tamil", "native": "தமிழ்", "status": "prototype_eval"},
    "te": {"name": "Telugu", "native": "తెలుగు", "status": "prototype_eval"},
    "kn": {"name": "Kannada", "native": "ಕನ್ನಡ", "status": "prototype_eval"},
    "ml": {"name": "Malayalam", "native": "മലയാളം", "status": "prototype_eval"},
    "or": {"name": "Odia", "native": "ଓଡ଼ିଆ", "status": "prototype_eval"},
    "bn": {"name": "Bengali", "native": "বাংলা", "status": "prototype_eval"},
    "en": {"name": "English", "native": "English", "status": "production"}
}

APP_NAME = "SwasthSetu"
APP_SUBTITLE = "Connecting every patient story to better clinical care."
VERSION = "2.0.0-SIH2026"

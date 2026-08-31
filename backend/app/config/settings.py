import os
from pathlib import Path
from dotenv import load_dotenv

# Load .env file if available
BASE_DIR = Path(__file__).resolve().parent.parent.parent
load_dotenv(BASE_DIR / ".env")

# Server Configuration
API_HOST: str = os.getenv("API_HOST", "127.0.0.1")
API_PORT: int = int(os.getenv("API_PORT", "8000"))

# AI Model Configuration
MODEL_NAME: str = os.getenv("MODEL_NAME", "Hemgg/Deepfake-audio-detection")
SAMPLE_RATE: int = int(os.getenv("SAMPLE_RATE", "16000"))
CHUNK_DURATION: float = float(os.getenv("CHUNK_DURATION", "2.0"))

# Voice Activity & Energy Thresholds
VAD_ENERGY_THRESHOLD: float = float(os.getenv("VAD_ENERGY_THRESHOLD", "0.01"))

# Risk Thresholds
LOW_RISK_THRESHOLD: float = float(os.getenv("LOW_RISK_THRESHOLD", "0.40"))
HIGH_RISK_THRESHOLD: float = float(os.getenv("HIGH_RISK_THRESHOLD", "0.70"))
RISK_HISTORY_SIZE: int = int(os.getenv("RISK_HISTORY_SIZE", "5"))

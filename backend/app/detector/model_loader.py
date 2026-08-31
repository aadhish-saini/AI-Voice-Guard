import os
import torch
from transformers import pipeline


MODEL_NAME = "Hemgg/Deepfake-audio-detection"


def get_device():
    """
    Select GPU when CUDA is available.
    Otherwise use CPU.
    """
    if torch.cuda.is_available():
        return "cuda"
    return "cpu"


def load_detector():
    """
    Load the AI voice deepfake detection model once.

    Returns:
        Transformers audio-classification pipeline.
    """
    device = get_device()

    print("Loading AI voice detection model...")
    print(f"Device: {device.upper()}")
    print(f"Model: {MODEL_NAME}")

    try:
        detector = pipeline(
            task="audio-classification",
            model=MODEL_NAME,
            device=device,
        )
    except Exception as err:
        print(f"Standard load failed ({err}), attempting local cache fallback...")
        detector = pipeline(
            task="audio-classification",
            model=MODEL_NAME,
            device=device,
            model_kwargs={"local_files_only": True},
        )

    print("\nModel loaded successfully.")
    print("Model label mapping:")
    print(detector.model.config.id2label)

    return detector
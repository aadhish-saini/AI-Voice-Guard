import argparse
import json
import torch
import librosa
import numpy as np
from transformers import pipeline


MODEL_NAME = "Hemgg/Deepfake-audio-detection"


def get_detector():
    device = 0 if torch.cuda.is_available() else -1

    print("Loading AI voice detection model...")

    detector = pipeline(
        task="audio-classification",
        model=MODEL_NAME,
        device=device
    )

    print("\nMODEL LABEL MAPPING:")
    print(detector.model.config.id2label)

    return detector


def analyze_audio(audio_path, detector):
    print(f"\nAnalyzing: {audio_path}")

    # Get the sample rate expected by the AI model
    target_sample_rate = detector.feature_extractor.sampling_rate

    print(f"Target sample rate: {target_sample_rate}")

    # Load audio using librosa
    # Automatically converts to mono and resamples
    audio, sample_rate = librosa.load(
        audio_path,
        sr=target_sample_rate,
        mono=True
    )

    print(f"Loaded sample rate: {sample_rate}")
    print(f"Audio samples: {len(audio)}")
    print(f"Duration: {len(audio) / sample_rate:.2f} seconds")

    # Normalize audio
    max_value = np.max(np.abs(audio))

    if max_value > 0:
        audio = audio / max_value

    # Run AI model
    results = detector(
        audio,
        sampling_rate=target_sample_rate
    )

    print("\nRaw model results:")
    print(results)

    scores = {
        item["label"].lower(): float(item["score"])
        for item in results
    }

    return scores


def interpret_results(scores):
    fake_score = 0.0
    real_score = 0.0

    for label, score in scores.items():
        label = label.lower()

        if label == "aivoice":
            fake_score = score

        elif label == "humanvoice":
            real_score = score

    return fake_score, real_score


def get_risk_level(fake_probability):
    percentage = fake_probability * 100

    if percentage < 40:
        return "LOW"

    elif percentage < 70:
        return "MEDIUM"

    return "HIGH"


def main():
    parser = argparse.ArgumentParser(
        description="AI Voice / Deepfake Detection System"
    )

    parser.add_argument(
        "audio",
        help="Path to the audio file to analyze"
    )

    args = parser.parse_args()

    detector = get_detector()

    scores = analyze_audio(
        args.audio,
        detector
    )

    fake_probability, real_probability = interpret_results(scores)

    risk_level = get_risk_level(fake_probability)

    result = {
        "audio_file": args.audio,
        "fake_probability": round(fake_probability * 100, 2),
        "real_probability": round(real_probability * 100, 2),
        "risk_level": risk_level,
        "verdict": (
            "LIKELY AI-GENERATED / SYNTHETIC"
            if fake_probability >= 0.5
            else "LIKELY HUMAN / GENUINE"
        )
    }

    print("\n" + "=" * 50)
    print(" AI VOICE DETECTION RESULT")
    print("=" * 50)

    print(
        f"\nFake probability: "
        f"{result['fake_probability']}%"
    )

    print(
        f"Real probability: "
        f"{result['real_probability']}%"
    )

    print(f"Risk level: {result['risk_level']}")
    print(f"Verdict: {result['verdict']}")

    print("\nJSON RESULT:")
    print(json.dumps(result, indent=4))


if __name__ == "__main__":
    main()
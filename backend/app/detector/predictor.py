import numpy as np


def predict_audio(detector, audio: np.ndarray, sampling_rate: int) -> dict:
    """
    Run the AI voice detector on an audio array.

    Args:
        detector: Loaded Hugging Face audio-classification pipeline.
        audio: Audio samples as a NumPy array.
        sampling_rate: Sample rate of the provided audio.

    Returns:
        Dictionary containing AI and human probabilities.
    """

    # Make sure the input is a NumPy array.
    if not isinstance(audio, np.ndarray):
        audio = np.asarray(audio, dtype=np.float32)

    # Make sure the audio uses float32.
    audio = audio.astype(np.float32, copy=False)

    # Convert stereo/multi-channel audio to mono.
    if audio.ndim > 1:
        audio = np.mean(audio, axis=0)

    # Reject empty audio.
    if audio.size == 0:
        raise ValueError("Audio input is empty.")

    # Reject invalid numerical values.
    if not np.isfinite(audio).all():
        raise ValueError("Audio contains NaN or infinite values.")

    # Normalize audio.
    max_value = np.max(np.abs(audio))

    if max_value > 0:
        audio = audio / max_value

    # Run the AI model.
    results = detector(
        audio,
        sampling_rate=sampling_rate,
    )

    # Convert model results into a simple dictionary.
    scores = {
        item["label"].lower(): float(item["score"])
        for item in results
    }

    # Match the labels used by your existing detector.
    fake_probability = scores.get("aivoice", 0.0)
    real_probability = scores.get("humanvoice", 0.0)

    return {
        "ai_probability": fake_probability,
        "human_probability": real_probability,
        "raw_scores": scores,
    }
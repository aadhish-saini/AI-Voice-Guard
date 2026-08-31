import numpy as np


def normalize_audio(audio: np.ndarray) -> np.ndarray:
    """
    Normalize audio amplitude to approximately [-1.0, 1.0].

    Args:
        audio:
            Audio samples as a NumPy array.

    Returns:
        Normalized float32 NumPy array.
    """

    if audio is None:
        raise ValueError("Audio cannot be None.")

    audio = np.asarray(audio, dtype=np.float32)

    if audio.size == 0:
        raise ValueError("Audio cannot be empty.")

    # Convert multi-channel audio to mono.
    if audio.ndim > 1:
        audio = np.mean(audio, axis=0)

    audio = audio.flatten()

    # Reject invalid numerical values.
    if not np.isfinite(audio).all():
        raise ValueError(
            "Audio contains NaN or infinite values."
        )

    max_value = np.max(np.abs(audio))

    # Completely silent audio does not need normalization.
    if max_value == 0:
        return audio

    normalized = audio / max_value

    return normalized.astype(np.float32, copy=False)
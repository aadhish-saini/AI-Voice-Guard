import numpy as np
import librosa


def resample_audio(
    audio: np.ndarray,
    original_sample_rate: int,
    target_sample_rate: int,
) -> np.ndarray:
    """
    Resample an audio signal to the target sample rate.

    Args:
        audio:
            Audio samples as a NumPy array.

        original_sample_rate:
            Sample rate of the incoming audio.

        target_sample_rate:
            Sample rate required by the AI model.

    Returns:
        Resampled mono audio as float32 NumPy array.
    """

    if audio is None:
        raise ValueError("Audio cannot be None.")

    audio = np.asarray(audio, dtype=np.float32)

    if audio.size == 0:
        raise ValueError("Audio cannot be empty.")

    if original_sample_rate <= 0:
        raise ValueError(
            "original_sample_rate must be greater than 0."
        )

    if target_sample_rate <= 0:
        raise ValueError(
            "target_sample_rate must be greater than 0."
        )

    # Convert multi-channel audio to mono.
    if audio.ndim > 1:
        audio = np.mean(audio, axis=0)

    audio = audio.flatten()

    if not np.isfinite(audio).all():
        raise ValueError(
            "Audio contains NaN or infinite values."
        )

    # No resampling is required.
    if original_sample_rate == target_sample_rate:
        return audio.astype(np.float32, copy=False)

    resampled = librosa.resample(
        y=audio,
        orig_sr=original_sample_rate,
        target_sr=target_sample_rate,
    )

    return np.asarray(resampled, dtype=np.float32)
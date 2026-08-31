import numpy as np


class VoiceActivityDetector:
    """
    Lightweight energy-based voice activity detector.

    This detector determines whether an audio chunk contains
    enough signal energy to be considered active audio.
    """

    def __init__(self, energy_threshold: float = 0.01):
        if energy_threshold < 0:
            raise ValueError(
                "energy_threshold cannot be negative."
            )

        self.energy_threshold = float(energy_threshold)

    def calculate_rms(self, audio: np.ndarray) -> float:
        """
        Calculate the Root Mean Square (RMS) energy of audio.
        """

        if audio is None:
            raise ValueError("Audio cannot be None.")

        audio = np.asarray(audio, dtype=np.float32)

        if audio.size == 0:
            return 0.0

        if audio.ndim > 1:
            audio = np.mean(audio, axis=0)

        audio = audio.flatten()

        if not np.isfinite(audio).all():
            raise ValueError(
                "Audio contains NaN or infinite values."
            )

        rms = np.sqrt(np.mean(np.square(audio)))

        return float(rms)

    def is_voice_active(self, audio: np.ndarray) -> bool:
        """
        Determine whether the audio contains enough signal
        energy to be considered active.
        """

        rms = self.calculate_rms(audio)

        return rms >= self.energy_threshold

    def analyze(self, audio: np.ndarray) -> dict:
        """
        Analyze an audio chunk and return VAD information.
        """

        rms = self.calculate_rms(audio)

        active = rms >= self.energy_threshold

        return {
            "voice_active": active,
            "rms_energy": round(rms, 6),
            "threshold": self.energy_threshold,
        }

    def set_threshold(self, threshold: float):
        """
        Update the energy threshold.
        """

        if threshold < 0:
            raise ValueError(
                "energy_threshold cannot be negative."
            )

        self.energy_threshold = float(threshold)
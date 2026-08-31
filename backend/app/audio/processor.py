import numpy as np

from .normalizer import normalize_audio
from .resampler import resample_audio
from .vad import VoiceActivityDetector


class AudioProcessor:
    """
    Prepares incoming audio chunks for AI voice analysis.

    Processing pipeline:

        Input audio
            ↓
        Voice Activity Detection
            ↓
        Resampling
            ↓
        Normalization
            ↓
        Processed audio
    """

    def __init__(
        self,
        target_sample_rate: int,
        energy_threshold: float = 0.01,
    ):
        if target_sample_rate <= 0:
            raise ValueError(
                "target_sample_rate must be greater than 0."
            )

        self.target_sample_rate = int(target_sample_rate)

        self.vad = VoiceActivityDetector(
            energy_threshold=energy_threshold
        )

    def process(
        self,
        audio: np.ndarray,
        original_sample_rate: int,
    ) -> dict:
        """
        Process one audio chunk.

        Args:
            audio:
                Incoming audio samples.

            original_sample_rate:
                Sample rate of the incoming audio.

        Returns:
            Dictionary containing processing information
            and processed audio when speech is detected.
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

        # Convert multi-channel audio to mono.
        if audio.ndim > 1:
            audio = np.mean(audio, axis=0)

        audio = audio.flatten()

        if not np.isfinite(audio).all():
            raise ValueError(
                "Audio contains NaN or infinite values."
            )

        # Step 1: Voice Activity Detection.
        vad_result = self.vad.analyze(audio)

        if not vad_result["voice_active"]:
            return {
                "voice_active": False,
                "rms_energy": vad_result["rms_energy"],
                "original_sample_rate": original_sample_rate,
                "target_sample_rate": self.target_sample_rate,
                "audio": None,
            }

        # Step 2: Resample.
        processed_audio = resample_audio(
            audio=audio,
            original_sample_rate=original_sample_rate,
            target_sample_rate=self.target_sample_rate,
        )

        # Step 3: Normalize.
        processed_audio = normalize_audio(processed_audio)

        return {
            "voice_active": True,
            "rms_energy": vad_result["rms_energy"],
            "original_sample_rate": original_sample_rate,
            "target_sample_rate": self.target_sample_rate,
            "audio": processed_audio,
        }

    def is_voice_active(self, audio: np.ndarray) -> bool:
        """
        Quickly check whether an audio chunk contains
        active audio.
        """

        return self.vad.is_voice_active(audio)

    def set_vad_threshold(self, threshold: float):
        """
        Update the VAD energy threshold.
        """

        self.vad.set_threshold(threshold)
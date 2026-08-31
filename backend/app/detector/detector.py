import numpy as np
from .predictor import predict_audio


class VoiceDetector:
    """
    Reusable AI voice deepfake detector.

    The model is loaded once when the detector is created.
    Individual audio chunks can then be analyzed repeatedly.
    """

    def __init__(self):
        print("Initializing VoiceDetector...", flush=True)
        from .model_loader import load_detector

        self.detector = load_detector()
        self.sampling_rate = self.detector.feature_extractor.sampling_rate

        print(f"Detector ready. Expected sampling rate: {self.sampling_rate} Hz", flush=True)

    def analyze(self, audio: np.ndarray, sampling_rate: int) -> dict:
        """
        Analyze one audio chunk.

        Args:
            audio: Audio samples as a NumPy array.
            sampling_rate: Sample rate of the provided audio.

        Returns:
            Detection result dictionary.
        """
        if audio is None:
            raise ValueError("Audio cannot be None.")

        if not isinstance(audio, np.ndarray):
            audio = np.asarray(audio, dtype=np.float32)

        if audio.size == 0:
            raise ValueError("Audio chunk is empty.")

        result = predict_audio(
            detector=self.detector,
            audio=audio,
            sampling_rate=sampling_rate,
        )

        return {
            "ai_probability": result["ai_probability"],
            "human_probability": result["human_probability"],
            "raw_scores": result["raw_scores"],
            "sampling_rate": sampling_rate,
            "model_sampling_rate": self.sampling_rate,
        }

    def get_model_sampling_rate(self) -> int:
        """
        Return the sampling rate expected by the AI model.
        """
        return self.sampling_rate
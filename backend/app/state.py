from threading import Lock
from app.calls.call_manager import CallManager
from app.detector.detector import VoiceDetector


class AppState:
    """
    Shared application state.

    Components that need to access call sessions or the AI
    detector should use this shared state instead of creating
    separate instances.
    """

    def __init__(self):
        self.call_manager = CallManager()
        self._voice_detector = None
        self._model_sample_rate = 16000
        self._lock = Lock()

    @property
    def voice_detector(self) -> VoiceDetector:
        if self._voice_detector is None:
            with self._lock:
                if self._voice_detector is None:
                    print("Initializing VoiceDetector singleton...")
                    self._voice_detector = VoiceDetector()
                    self._model_sample_rate = (
                        self._voice_detector.get_model_sampling_rate()
                    )
                    print(
                        f"VoiceDetector ready. Model sample rate: {self._model_sample_rate} Hz"
                    )
        return self._voice_detector

    @property
    def model_sample_rate(self) -> int:
        return self._model_sample_rate


app_state = AppState()
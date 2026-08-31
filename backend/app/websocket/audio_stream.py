import json
from typing import Any
import numpy as np

from app.audio.processor import AudioProcessor
from app.audio.receiver import AudioReceiver
from app.calls.call_manager import CallManager
from app.detector.risk_engine import RiskEngine
from app.config.settings import (
    CHUNK_DURATION,
    LOW_RISK_THRESHOLD,
    HIGH_RISK_THRESHOLD,
    RISK_HISTORY_SIZE,
)


class AudioStreamHandler:
    """
    Handles real-time audio streaming for one call.

    The handler receives audio data, processes it, runs the
    AI voice detector, computes rolling risk via RiskEngine,
    updates the call state, and returns structured detection results.
    """

    def __init__(
        self,
        call_manager: CallManager,
        voice_detector,
        target_sample_rate: int,
        input_sample_rate: int = 16000,
        chunk_duration: float = CHUNK_DURATION,
    ):
        self.call_manager = call_manager
        self.voice_detector = voice_detector

        self.input_sample_rate = input_sample_rate
        self.target_sample_rate = target_sample_rate

        self.audio_processor = AudioProcessor(
            target_sample_rate=target_sample_rate
        )

        self.audio_receiver = AudioReceiver(
            sample_rate=input_sample_rate,
            chunk_duration=chunk_duration,
            on_chunk=self._handle_audio_chunk,
        )

        self.risk_engine = RiskEngine(
            history_size=RISK_HISTORY_SIZE,
            low_threshold=LOW_RISK_THRESHOLD,
            high_threshold=HIGH_RISK_THRESHOLD,
        )

        self.call_id: str | None = None
        self.last_results: list[dict[str, Any]] = []

    def attach_call(self, call_id: str):
        """
        Attach this audio stream to a call session.
        """
        call = self.call_manager.require_call(call_id)
        self.call_id = call.call_id
        self.risk_engine.reset()

    def receive_audio(self, audio: np.ndarray) -> list[dict]:
        """
        Receive raw audio samples.
        The AudioReceiver will create complete analysis
        chunks when enough samples have arrived.
        """
        if self.call_id is None:
            raise RuntimeError(
                "No call is attached to this audio stream."
            )

        return self._receive_audio_internal(audio)

    def _receive_audio_internal(
        self,
        audio: np.ndarray,
    ) -> list[dict]:
        """
        Pass audio into the receiver and return collected chunk results.
        """
        self.audio_receiver.receive(audio)
        results = self.last_results.copy()
        self.last_results.clear()
        return results

    def _handle_audio_chunk(self, chunk: np.ndarray):
        """
        Process a complete audio chunk.
        This callback is called by AudioReceiver.
        """
        if self.call_id is None:
            return

        try:
            processed = self.audio_processor.process(
                audio=chunk,
                original_sample_rate=self.input_sample_rate,
            )

            # Silence or non-active voice detected
            if not processed["voice_active"]:
                result = {
                    "type": "audio_analysis",
                    "call_id": self.call_id,
                    "voice_active": False,
                    "rms_energy": processed.get("rms_energy", 0.0),
                    "ai_probability": 0.0,
                    "human_probability": 1.0,
                    "ai_percentage": 0.0,
                    "human_percentage": 100.0,
                    "risk_level": "LOW",
                    "verdict": "SILENCE / NO SPEECH",
                    "message": "No active speech detected in this chunk.",
                }
                self.last_results.append(result)
                return

            processed_audio = processed["audio"]
            if processed_audio is None:
                return

            # Run the AI voice detector on the processed audio
            detection = self.voice_detector.analyze(
                audio=processed_audio,
                sampling_rate=self.target_sample_rate,
            )

            raw_ai = detection["ai_probability"]
            raw_human = detection["human_probability"]

            # Compute rolling risk assessment
            risk_assessment = self.risk_engine.add_prediction(
                ai_probability=raw_ai,
                human_probability=raw_human,
            )

            # Record the result in the call session
            call = self.call_manager.record_analysis(
                call_id=self.call_id,
                ai_probability=risk_assessment["ai_probability"],
                human_probability=risk_assessment["human_probability"],
                risk_level=risk_assessment["risk_level"],
                verdict=risk_assessment["verdict"],
            )

            result = {
                "type": "audio_analysis",
                "call_id": self.call_id,
                "voice_active": True,
                "rms_energy": processed.get("rms_energy", 0.0),
                "ai_probability": risk_assessment["ai_probability"],
                "human_probability": risk_assessment["human_probability"],
                "ai_percentage": risk_assessment["ai_percentage"],
                "human_percentage": risk_assessment["human_percentage"],
                "raw_ai_probability": raw_ai,
                "raw_human_probability": raw_human,
                "risk_level": call.latest_risk_level,
                "verdict": call.latest_verdict,
                "chunks_analyzed": call.chunks_analyzed,
                "max_ai_probability": call.max_ai_probability,
            }

            self.last_results.append(result)

        except Exception as exc:
            self.last_results.append(
                {
                    "type": "error",
                    "call_id": self.call_id,
                    "message": str(exc),
                }
            )

    def flush(self) -> dict | None:
        """
        Flush incomplete audio when a call ends.
        """
        remaining = self.audio_receiver.flush()
        if remaining is None:
            return None

        return {
            "type": "stream_flush",
            "call_id": self.call_id,
            "remaining_samples": len(remaining),
        }

    def reset(self):
        """
        Reset the stream for another call.
        """
        self.audio_receiver.reset()
        self.risk_engine.reset()
        self.call_id = None
        self.last_results.clear()

    def get_statistics(self) -> dict:
        """
        Return audio stream statistics.
        """
        return {
            "call_id": self.call_id,
            "input_sample_rate": self.input_sample_rate,
            "target_sample_rate": self.target_sample_rate,
            "risk_history": self.risk_engine.get_history(),
            "receiver": self.audio_receiver.get_statistics(),
        }

    @staticmethod
    def encode_result(result: dict) -> str:
        """
        Convert a result dictionary into a JSON string.
        """
        return json.dumps(result)
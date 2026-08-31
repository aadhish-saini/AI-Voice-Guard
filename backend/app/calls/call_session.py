from datetime import datetime, timezone
from uuid import uuid4

from .call_state import CallState


class CallSession:
    """
    Represents one active or completed call.

    A CallSession keeps track of the call lifecycle and the
    latest voice-analysis information for that call.
    """

    def __init__(
        self,
        caller_id: str,
        receiver_id: str,
    ):
        if not caller_id:
            raise ValueError("caller_id cannot be empty.")

        if not receiver_id:
            raise ValueError("receiver_id cannot be empty.")

        self.call_id = str(uuid4())

        self.caller_id = caller_id
        self.receiver_id = receiver_id

        self.state = CallState.IDLE

        self.created_at = self._now()
        self.started_at = None
        self.ended_at = None

        self.chunks_analyzed = 0

        self.latest_ai_probability = 0.0
        self.latest_human_probability = 0.0

        self.latest_risk_level = "LOW"
        self.latest_verdict = "NO ANALYSIS YET"

        self.max_ai_probability = 0.0

    @staticmethod
    def _now() -> datetime:
        """
        Return the current UTC time.
        """

        return datetime.now(timezone.utc)

    def set_state(self, state: CallState):
        """
        Change the current call state.
        """

        if not isinstance(state, CallState):
            raise ValueError(
                "state must be an instance of CallState."
            )

        self.state = state

    def mark_incoming(self):
        """
        Mark the call as incoming.
        """

        self.set_state(CallState.INCOMING)

    def accept(self):
        """
        Accept the incoming call.
        """

        self.set_state(CallState.ACCEPTED)

    def start_connecting(self):
        """
        Mark the call as connecting.
        """

        self.set_state(CallState.CONNECTING)

    def start(self):
        """
        Mark the call as active and record its start time.
        """

        if self.started_at is None:
            self.started_at = self._now()

        self.set_state(CallState.ACTIVE)

    def start_analysis(self):
        """
        Mark the call as actively analyzing voice.
        """

        self.set_state(CallState.ANALYZING)

    def mark_warning(self):
        """
        Mark the call as having a high-risk voice warning.
        """

        self.set_state(CallState.WARNING)

    def record_analysis(
        self,
        ai_probability: float,
        human_probability: float,
        risk_level: str,
        verdict: str,
    ):
        """
        Record the result from one processed audio chunk.
        """

        ai_probability = float(ai_probability)
        human_probability = float(human_probability)

        if not 0 <= ai_probability <= 1:
            raise ValueError(
                "ai_probability must be between 0 and 1."
            )

        if not 0 <= human_probability <= 1:
            raise ValueError(
                "human_probability must be between 0 and 1."
            )

        self.chunks_analyzed += 1

        self.latest_ai_probability = ai_probability
        self.latest_human_probability = human_probability

        self.latest_risk_level = str(risk_level)
        self.latest_verdict = str(verdict)

        self.max_ai_probability = max(
            self.max_ai_probability,
            ai_probability,
        )

        if self.latest_risk_level.upper() == "HIGH":
            self.mark_warning()
        else:
            self.start_analysis()

    def end(self):
        """
        End the call and record the end time.
        """

        if self.ended_at is None:
            self.ended_at = self._now()

        self.set_state(CallState.ENDED)

    def fail(self):
        """
        Mark the call as failed.
        """

        self.ended_at = self._now()
        self.set_state(CallState.FAILED)

    def duration_seconds(self) -> float:
        """
        Return the call duration in seconds.

        If the call is still active, duration is calculated
        until the current time.
        """

        if self.started_at is None:
            return 0.0

        end_time = self.ended_at or self._now()

        duration = (
            end_time - self.started_at
        ).total_seconds()

        return max(0.0, duration)

    def to_dict(self) -> dict:
        """
        Convert the call session into a JSON-friendly dictionary.
        """

        return {
            "call_id": self.call_id,
            "caller_id": self.caller_id,
            "receiver_id": self.receiver_id,
            "state": self.state.value,
            "created_at": self.created_at.isoformat(),
            "started_at": (
                self.started_at.isoformat()
                if self.started_at
                else None
            ),
            "ended_at": (
                self.ended_at.isoformat()
                if self.ended_at
                else None
            ),
            "duration_seconds": round(
                self.duration_seconds(),
                2,
            ),
            "chunks_analyzed": self.chunks_analyzed,
            "latest_ai_probability": round(
                self.latest_ai_probability,
                4,
            ),
            "latest_human_probability": round(
                self.latest_human_probability,
                4,
            ),
            "max_ai_probability": round(
                self.max_ai_probability,
                4,
            ),
            "risk_level": self.latest_risk_level,
            "verdict": self.latest_verdict,
        }
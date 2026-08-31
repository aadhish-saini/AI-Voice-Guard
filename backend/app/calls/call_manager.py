from threading import Lock

from .call_session import CallSession
from .call_state import CallState


class CallManager:
    """
    Manages call sessions currently known to the backend.

    The manager keeps call sessions in memory. Persistent storage
    such as Supabase will be added later.
    """

    def __init__(self):
        self._calls: dict[str, CallSession] = {}
        self._lock = Lock()

    def create_call(
        self,
        caller_id: str,
        receiver_id: str,
    ) -> CallSession:
        """
        Create and register a new call session.
        """

        call = CallSession(
            caller_id=caller_id,
            receiver_id=receiver_id,
        )

        call.mark_incoming()

        with self._lock:
            self._calls[call.call_id] = call

        return call

    def get_call(self, call_id: str) -> CallSession | None:
        """
        Return a call session by ID.

        Returns None if the call does not exist.
        """

        if not call_id:
            return None

        with self._lock:
            return self._calls.get(call_id)

    def require_call(self, call_id: str) -> CallSession:
        """
        Return a call session or raise an error if it doesn't exist.
        """

        call = self.get_call(call_id)

        if call is None:
            raise KeyError(
                f"Call session not found: {call_id}"
            )

        return call

    def accept_call(self, call_id: str) -> CallSession:
        """
        Accept an incoming call.
        """

        call = self.require_call(call_id)

        if call.state != CallState.INCOMING:
            raise ValueError(
                f"Cannot accept call in state: {call.state.value}"
            )

        call.accept()

        return call

    def connect_call(self, call_id: str) -> CallSession:
        """
        Mark a call as connecting.
        """

        call = self.require_call(call_id)

        if call.state != CallState.ACCEPTED:
            raise ValueError(
                f"Cannot connect call in state: {call.state.value}"
            )

        call.start_connecting()

        return call

    def start_call(self, call_id: str) -> CallSession:
        """
        Mark a call as active.
        """

        call = self.require_call(call_id)

        if call.state != CallState.CONNECTING:
            raise ValueError(
                f"Cannot start call in state: {call.state.value}"
            )

        call.start()

        return call

    def record_analysis(
        self,
        call_id: str,
        ai_probability: float,
        human_probability: float,
        risk_level: str,
        verdict: str,
    ) -> CallSession:
        """
        Record an AI voice analysis result for a call.
        """

        call = self.require_call(call_id)

        if call.state not in {
            CallState.ACTIVE,
            CallState.ANALYZING,
            CallState.WARNING,
        }:
            raise ValueError(
                f"Cannot analyze call in state: {call.state.value}"
            )

        call.record_analysis(
            ai_probability=ai_probability,
            human_probability=human_probability,
            risk_level=risk_level,
            verdict=verdict,
        )

        return call

    def end_call(self, call_id: str) -> CallSession:
        """
        End a call.
        """

        call = self.require_call(call_id)

        if call.state == CallState.ENDED:
            return call

        call.end()

        return call

    def fail_call(self, call_id: str) -> CallSession:
        """
        Mark a call as failed.
        """

        call = self.require_call(call_id)

        call.fail()

        return call

    def remove_call(self, call_id: str) -> bool:
        """
        Remove a call session from memory.

        Returns True if a call was removed.
        """

        with self._lock:
            return self._calls.pop(call_id, None) is not None

    def get_active_calls(self) -> list[CallSession]:
        """
        Return calls that have not ended or failed.
        """

        with self._lock:
            return [
                call
                for call in self._calls.values()
                if call.state
                not in {
                    CallState.ENDED,
                    CallState.FAILED,
                }
            ]

    def get_all_calls(self) -> list[CallSession]:
        """
        Return every call currently stored in memory.
        """

        with self._lock:
            return list(self._calls.values())

    def get_call_count(self) -> int:
        """
        Return the number of calls currently stored.
        """

        with self._lock:
            return len(self._calls)

    def clear(self):
        """
        Remove all call sessions.

        Useful for testing and development.
        """

        with self._lock:
            self._calls.clear()
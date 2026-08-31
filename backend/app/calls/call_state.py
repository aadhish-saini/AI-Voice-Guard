from enum import Enum


class CallState(str, Enum):
    """
    Represents the lifecycle of a call.
    """

    IDLE = "IDLE"

    INCOMING = "INCOMING"

    ACCEPTED = "ACCEPTED"

    CONNECTING = "CONNECTING"

    ACTIVE = "ACTIVE"

    ANALYZING = "ANALYZING"

    WARNING = "WARNING"

    ENDED = "ENDED"

    FAILED = "FAILED"
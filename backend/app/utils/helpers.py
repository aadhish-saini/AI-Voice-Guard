from datetime import datetime, timezone
import math

def format_duration(seconds: float) -> str:
    """
    Format seconds into mm:ss or hh:mm:ss.
    """
    total_seconds = max(0, int(math.floor(seconds)))
    hours = total_seconds // 3600
    minutes = (total_seconds % 3600) // 60
    remaining_seconds = total_seconds % 60

    if hours > 0:
        return f"{hours:02d}:{minutes:02d}:{remaining_seconds:02d}"
    return f"{minutes:02d}:{remaining_seconds:02d}"

def utc_now() -> datetime:
    """
    Return current UTC datetime.
    """
    return datetime.now(timezone.utc)

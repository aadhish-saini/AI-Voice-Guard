from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

from app.state import app_state


router = APIRouter(
    prefix="/api/calls",
    tags=["Calls"],
)


class CreateCallRequest(BaseModel):
    caller_id: str
    receiver_id: str


@router.post("")
async def create_call(request: CreateCallRequest):
    """
    Create a new incoming call session.
    """
    try:
        call = app_state.call_manager.create_call(
            caller_id=request.caller_id,
            receiver_id=request.receiver_id,
        )

        return {
            "success": True,
            "call": call.to_dict(),
        }

    except ValueError as exc:
        raise HTTPException(
            status_code=400,
            detail=str(exc),
        )


@router.get("/history")
async def get_call_history():
    """
    Return all call sessions (active and ended), ordered newest first.
    """
    calls = app_state.call_manager.get_all_calls()
    # Sort by created_at descending
    sorted_calls = sorted(
        [call.to_dict() for call in calls],
        key=lambda c: c.get("created_at", ""),
        reverse=True,
    )

    return {
        "success": True,
        "count": len(sorted_calls),
        "calls": sorted_calls,
    }


@router.get("/stats")
async def get_call_statistics():
    """
    Return high-level summary statistics across all calls.
    """
    calls = app_state.call_manager.get_all_calls()
    call_dicts = [call.to_dict() for call in calls]

    total_calls = len(call_dicts)
    active_calls = len([c for c in call_dicts if c["state"] not in {"ENDED", "FAILED"}])
    analyzed_calls = len([c for c in call_dicts if c["chunks_analyzed"] > 0])
    ai_detected_calls = len([c for c in call_dicts if c["max_ai_probability"] >= 0.5])
    human_calls = len([c for c in call_dicts if c["chunks_analyzed"] > 0 and c["max_ai_probability"] < 0.5])

    avg_ai_prob = (
        round(sum(c["latest_ai_probability"] for c in call_dicts) / total_calls * 100, 1)
        if total_calls > 0
        else 0.0
    )

    max_risk = "LOW"
    for c in call_dicts:
        if c.get("risk_level") == "HIGH":
            max_risk = "HIGH"
            break
        elif c.get("risk_level") == "MEDIUM":
            max_risk = "MEDIUM"

    return {
        "success": True,
        "stats": {
            "total_calls": total_calls,
            "active_calls": active_calls,
            "analyzed_calls": analyzed_calls,
            "ai_detected_calls": ai_detected_calls,
            "human_calls": human_calls,
            "average_ai_percentage": avg_ai_prob,
            "highest_risk_detected": max_risk,
        }
    }


@router.get("/{call_id}")
async def get_call(call_id: str):
    """
    Get the current state and analysis information for a call.
    """
    call = app_state.call_manager.get_call(call_id)

    if call is None:
        raise HTTPException(
            status_code=404,
            detail="Call not found.",
        )

    return {
        "success": True,
        "call": call.to_dict(),
    }


@router.post("/{call_id}/accept")
async def accept_call(call_id: str):
    """
    Accept an incoming call.
    """
    try:
        call = app_state.call_manager.accept_call(call_id)

        return {
            "success": True,
            "call": call.to_dict(),
        }

    except KeyError:
        raise HTTPException(
            status_code=404,
            detail="Call not found.",
        )

    except ValueError as exc:
        raise HTTPException(
            status_code=400,
            detail=str(exc),
        )


@router.post("/{call_id}/connect")
async def connect_call(call_id: str):
    """
    Move an accepted call into the connecting state.
    """
    try:
        call = app_state.call_manager.connect_call(call_id)

        return {
            "success": True,
            "call": call.to_dict(),
        }

    except KeyError:
        raise HTTPException(
            status_code=404,
            detail="Call not found.",
        )

    except ValueError as exc:
        raise HTTPException(
            status_code=400,
            detail=str(exc),
        )


@router.post("/{call_id}/start")
async def start_call(call_id: str):
    """
    Start the actual call.
    """
    try:
        call = app_state.call_manager.start_call(call_id)

        return {
            "success": True,
            "call": call.to_dict(),
        }

    except KeyError:
        raise HTTPException(
            status_code=404,
            detail="Call not found.",
        )

    except ValueError as exc:
        raise HTTPException(
            status_code=400,
            detail=str(exc),
        )


@router.post("/{call_id}/end")
async def end_call(call_id: str):
    """
    End the call.
    """
    try:
        call = app_state.call_manager.end_call(call_id)

        return {
            "success": True,
            "call": call.to_dict(),
        }

    except KeyError:
        raise HTTPException(
            status_code=404,
            detail="Call not found.",
        )


@router.post("/{call_id}/fail")
async def fail_call(call_id: str):
    """
    Mark a call as failed.
    """
    try:
        call = app_state.call_manager.fail_call(call_id)

        return {
            "success": True,
            "call": call.to_dict(),
        }

    except KeyError:
        raise HTTPException(
            status_code=404,
            detail="Call not found.",
        )


@router.get("")
async def get_active_calls():
    """
    Return currently active calls.
    """
    calls = app_state.call_manager.get_active_calls()

    return {
        "success": True,
        "count": len(calls),
        "calls": [
            call.to_dict()
            for call in calls
        ],
    }
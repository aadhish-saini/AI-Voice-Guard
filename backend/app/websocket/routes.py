import json

import numpy as np
from fastapi import APIRouter, WebSocket, WebSocketDisconnect

from app.state import app_state

from .audio_stream import AudioStreamHandler
from .connection_manager import ConnectionManager


router = APIRouter()

connection_manager = ConnectionManager()


@router.websocket("/ws/audio/{call_id}")
async def audio_websocket(
    websocket: WebSocket,
    call_id: str,
):
    """
    Real-time audio WebSocket endpoint.

    The frontend connects using:

        ws://localhost:8000/ws/audio/{call_id}

    Binary messages contain float32 audio samples.

    Text messages contain JSON control commands.
    """

    connection_id = f"audio:{call_id}"

    await connection_manager.connect(
        connection_id=connection_id,
        websocket=websocket,
    )

    stream = AudioStreamHandler(
        call_manager=app_state.call_manager,
        voice_detector=app_state.voice_detector,
        target_sample_rate=app_state.model_sample_rate,
        input_sample_rate=app_state.model_sample_rate,
        chunk_duration=2.0,
    )

    try:
        stream.attach_call(call_id)

        await connection_manager.send_json(
            connection_id,
            {
                "type": "connection",
                "status": "connected",
                "call_id": call_id,
                "message": "Audio analysis stream connected.",
            },
        )

        while True:
            message = await websocket.receive()

            # --------------------------------------------------
            # Binary audio data
            # --------------------------------------------------

            if message.get("bytes") is not None:
                audio_bytes = message["bytes"]

                if not audio_bytes:
                    continue

                audio = np.frombuffer(
                    audio_bytes,
                    dtype=np.float32,
                )

                if audio.size == 0:
                    continue

                results = stream.receive_audio(audio)

                for result in results:
                    await connection_manager.send_json(
                        connection_id,
                        result,
                    )

                continue

            # --------------------------------------------------
            # Text / JSON control message
            # --------------------------------------------------

            if message.get("text") is not None:
                text = message["text"]

                if not text:
                    continue

                try:
                    data = json.loads(text)

                except json.JSONDecodeError:
                    await connection_manager.send_json(
                        connection_id,
                        {
                            "type": "error",
                            "message": "Invalid JSON message.",
                        },
                    )
                    continue

                message_type = data.get("type")

                # --------------------------------------------------
                # Ping
                # --------------------------------------------------

                if message_type == "ping":

                    await connection_manager.send_json(
                        connection_id,
                        {
                            "type": "pong",
                        },
                    )

                # --------------------------------------------------
                # Statistics
                # --------------------------------------------------

                elif message_type == "stats":

                    await connection_manager.send_json(
                        connection_id,
                        {
                            "type": "stats",
                            "data": stream.get_statistics(),
                        },
                    )

                # --------------------------------------------------
                # End stream
                # --------------------------------------------------

                elif message_type == "end":

                    flush_result = stream.flush()

                    if flush_result is not None:
                        await connection_manager.send_json(
                            connection_id,
                            flush_result,
                        )

                    await connection_manager.send_json(
                        connection_id,
                        {
                            "type": "stream_ended",
                            "call_id": call_id,
                        },
                    )

                    break

                else:

                    await connection_manager.send_json(
                        connection_id,
                        {
                            "type": "error",
                            "message": (
                                f"Unknown message type: "
                                f"{message_type}"
                            ),
                        },
                    )

    except WebSocketDisconnect:
        pass

    except Exception as exc:

        try:
            await connection_manager.send_json(
                connection_id,
                {
                    "type": "error",
                    "call_id": call_id,
                    "message": str(exc),
                },
            )
        except Exception:
            pass

    finally:

        connection_manager.disconnect(
            connection_id
        )

        stream.reset()
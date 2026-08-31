import asyncio
import json
import numpy as np
import websockets
import httpx

API_BASE_URL = "http://127.0.0.1:8000"
WS_BASE_URL = "ws://127.0.0.1:8000"


async def main():
    print("==================================================", flush=True)
    print("AI VOICE GUARD - END-TO-END INTEGRATION TEST", flush=True)
    print("==================================================", flush=True)

    async with httpx.AsyncClient(base_url=API_BASE_URL, timeout=30.0) as client:
        # 1. Health check
        print("\n[1/5] Testing Health Check endpoint...", flush=True)
        res = await client.get("/health")
        print("Health check response:", res.status_code, res.json(), flush=True)
        assert res.status_code == 200
        assert res.json()["status"] == "healthy"

        # 2. Get Stats
        print("\n[2/5] Testing Call Stats endpoint...", flush=True)
        res = await client.get("/api/calls/stats")
        print("Stats response:", res.status_code, res.json(), flush=True)
        assert res.status_code == 200

        # 3. Create Call
        print("\n[3/5] Creating Call Session...", flush=True)
        res = await client.post(
            "/api/calls",
            json={"caller_id": "test-caller-+15551234", "receiver_id": "operator-01"},
        )
        print("Create call response:", res.status_code, res.json(), flush=True)
        assert res.status_code == 200
        call_id = res.json()["call"]["call_id"]
        print(f"-> Created call_id: {call_id}", flush=True)

        # Transition call states
        await client.post(f"/api/calls/{call_id}/accept")
        await client.post(f"/api/calls/{call_id}/connect")
        start_res = await client.post(f"/api/calls/{call_id}/start")
        print(f"Call started status: {start_res.json()['call']['state']}", flush=True)

        # 4. WebSocket Audio Streaming & AI Detection
        print(f"\n[4/5] Connecting WebSocket stream to ws://127.0.0.1:8000/ws/audio/{call_id} ...", flush=True)
        ws_url = f"{WS_BASE_URL}/ws/audio/{call_id}"
        async with websockets.connect(ws_url) as ws:
            # 4a. Receive initial connection message
            init_msg = await ws.recv()
            init_data = json.loads(init_msg)
            print("Received initial WS message:", init_data, flush=True)
            assert init_data.get("type") == "connection"

            # 4b. Generate 2.5 seconds of 16kHz synthetic audio tone (sine wave @ 440Hz)
            sample_rate = 16000
            duration = 2.5
            t = np.linspace(0, duration, int(sample_rate * duration), endpoint=False, dtype=np.float32)
            audio_samples = 0.6 * np.sin(2 * np.pi * 440 * t)
            audio_bytes = audio_samples.tobytes()

            print(f"Streaming {len(audio_bytes)} bytes of 16kHz audio samples...", flush=True)
            # Send in 5 packets of 500ms
            chunk_size = len(audio_bytes) // 5
            for i in range(5):
                packet = audio_bytes[i * chunk_size : (i + 1) * chunk_size]
                await ws.send(packet)
                await asyncio.sleep(0.05)

            print("Waiting for AI detector prediction message from WebSocket...", flush=True)
            msg = await asyncio.wait_for(ws.recv(), timeout=30.0)
            data = json.loads(msg)
            print("\n>>> RECEIVED REAL-TIME AI VOICE GUARD DETECTION RESPONSE:", flush=True)
            print(json.dumps(data, indent=2), flush=True)
            assert data["type"] == "audio_analysis"
            assert "ai_probability" in data
            assert "risk_level" in data
            assert "verdict" in data
            print(f"\n[OK] AI Probability: {data['ai_probability']*100:.1f}%", flush=True)
            print(f"[OK] Human Probability: {data['human_probability']*100:.1f}%", flush=True)
            print(f"[OK] Risk Level: {data['risk_level']}", flush=True)
            print(f"[OK] Verdict: {data['verdict']}", flush=True)

            # Send end signal
            await ws.send(json.dumps({"type": "end"}))
            await asyncio.sleep(0.2)

        # 5. End Call & Check History
        print("\n[5/5] Ending Call and Verifying History...", flush=True)
        end_res = await client.post(f"/api/calls/{call_id}/end")
        print("End call response:", end_res.json()["call"], flush=True)

        hist_res = await client.get("/api/calls/history")
        calls = hist_res.json()["calls"]
        print(f"History contains {len(calls)} recorded calls.", flush=True)
        assert len(calls) >= 1
        assert any(c["call_id"] == call_id for c in calls)

    print("\n==================================================", flush=True)
    print("ALL END-TO-END SYSTEM INTEGRATION TESTS PASSED!", flush=True)
    print("==================================================", flush=True)


if __name__ == "__main__":
    asyncio.run(main())

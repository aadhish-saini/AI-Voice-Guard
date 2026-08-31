import time
import sys

print("1. Starting diagnostic startup...", flush=True)
t0 = time.time()

print("2. Importing fastapi...", flush=True)
from fastapi import FastAPI
print(f"FastAPI imported in {time.time() - t0:.2f}s", flush=True)

t1 = time.time()
print("3. Importing app.calls.routes...", flush=True)
from app.calls.routes import router as call_router
print(f"call_router imported in {time.time() - t1:.2f}s", flush=True)

t2 = time.time()
print("4. Importing app.websocket.routes...", flush=True)
from app.websocket.routes import router as websocket_router
print(f"websocket_router imported in {time.time() - t2:.2f}s", flush=True)

t3 = time.time()
print("5. Importing app.main...", flush=True)
from app.main import app
print(f"app imported in {time.time() - t3:.2f}s", flush=True)

print(f"TOTAL STARTUP IMPORT TIME: {time.time() - t0:.2f}s", flush=True)

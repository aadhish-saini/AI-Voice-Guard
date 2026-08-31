from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.calls.routes import router as call_router

from app.websocket.routes import router as websocket_router


app = FastAPI(
    title="AI Voice Guard",
    description="Real-time AI voice cloning detection system.",
    version="1.0.0",
)


# ------------------------------------------------------------
# CORS
# ------------------------------------------------------------

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ------------------------------------------------------------
# WebSocket routes
# ------------------------------------------------------------

app.include_router(websocket_router)
app.include_router(call_router)


# ------------------------------------------------------------
# Health check
# ------------------------------------------------------------

@app.get("/")
async def root():
    return {
        "name": "AI Voice Guard",
        "status": "running",
        "version": "1.0.0",
    }


@app.get("/health")
async def health():
    return {
        "status": "healthy",
    }
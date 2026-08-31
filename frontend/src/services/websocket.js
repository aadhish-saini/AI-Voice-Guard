const WS_BASE_URL =
    import.meta.env?.VITE_WS_BASE_URL || "ws://localhost:8000";

class AudioWebSocket {
    constructor() {
        this.socket = null;
        this.callId = null;

        this.onMessageCallback = null;
        this.onOpenCallback = null;
        this.onCloseCallback = null;
        this.onErrorCallback = null;
    }

    connect(callId) {
        return new Promise((resolve, reject) => {
            if (!callId) {
                reject(new Error("callId is required."));
                return;
            }

            this.callId = callId;
            const url = `${WS_BASE_URL}/ws/audio/${callId}`;

            try {
                this.socket = new WebSocket(url);
                this.socket.binaryType = "arraybuffer";

                this.socket.onopen = () => {
                    console.log("[AudioWebSocket] Connected successfully to:", url);
                    if (this.onOpenCallback) {
                        this.onOpenCallback();
                    }
                    resolve();
                };

                this.socket.onmessage = (event) => {
                    this.handleMessage(event);
                };

                this.socket.onerror = (error) => {
                    console.error("[AudioWebSocket] Error:", error);
                    if (this.onErrorCallback) {
                        this.onErrorCallback(error);
                    }
                    reject(error);
                };

                this.socket.onclose = (event) => {
                    console.log("[AudioWebSocket] Disconnected:", event.code, event.reason);
                    if (this.onCloseCallback) {
                        this.onCloseCallback(event);
                    }
                };
            } catch (err) {
                reject(err);
            }
        });
    }

    handleMessage(event) {
        try {
            const data = JSON.parse(event.data);
            if (this.onMessageCallback) {
                this.onMessageCallback(data);
            }
        } catch (error) {
            console.error("[AudioWebSocket] Failed to parse WebSocket message:", error);
        }
    }

    sendAudio(audioBuffer) {
        if (!this.isConnected()) {
            throw new Error("WebSocket is not connected.");
        }

        if (!(audioBuffer instanceof ArrayBuffer)) {
            throw new TypeError("audioBuffer must be an ArrayBuffer.");
        }

        this.socket.send(audioBuffer);
    }

    sendPing() {
        this.sendJSON({
            type: "ping",
        });
    }

    requestStats() {
        this.sendJSON({
            type: "stats",
        });
    }

    endStream() {
        if (!this.isConnected()) {
            return;
        }

        this.sendJSON({
            type: "end",
        });
    }

    sendJSON(data) {
        if (!this.isConnected()) {
            throw new Error("WebSocket is not connected.");
        }

        this.socket.send(JSON.stringify(data));
    }

    isConnected() {
        return (
            this.socket !== null &&
            this.socket.readyState === WebSocket.OPEN
        );
    }

    disconnect() {
        if (this.socket) {
            try {
                this.socket.close();
            } catch {
                // ignore
            }
        }

        this.socket = null;
        this.callId = null;
    }

    onMessage(callback) {
        this.onMessageCallback = callback;
    }

    onOpen(callback) {
        this.onOpenCallback = callback;
    }

    onClose(callback) {
        this.onCloseCallback = callback;
    }

    onError(callback) {
        this.onErrorCallback = callback;
    }
}

export default AudioWebSocket;
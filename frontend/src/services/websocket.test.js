import AudioWebSocket from "./websocket";

const client = new AudioWebSocket();

client.onOpen(() => {
    console.log("TEST: WebSocket opened.");
});

client.onMessage((message) => {
    console.log("TEST: Server message:", message);
});

client.onClose(() => {
    console.log("TEST: WebSocket closed.");
});

client.onError((error) => {
    console.error("TEST: WebSocket error:", error);
});

console.log(
    "WebSocket client created successfully."
);
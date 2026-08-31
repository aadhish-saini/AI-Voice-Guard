import React, {
    createContext,
    useContext,
    useState,
    useEffect,
    useCallback,
    useRef,
} from "react";

import api, { ApiError } from "../services/api";
import AudioWebSocket from "../services/websocket";
import useAudioCapture from "../hooks/useAudioCapture";
import useDetection from "../hooks/useDetection";


const CallContext = createContext(null);

export function CallProvider({ children }) {
    const [activeCall, setActiveCall] = useState(null);
    const [callHistory, setCallHistory] = useState([]);
    const [callStats, setCallStats] = useState({
        total_calls: 0,
        active_calls: 0,
        analyzed_calls: 0,
        ai_detected_calls: 0,
        human_calls: 0,
        average_ai_percentage: 0,
        highest_risk_detected: "LOW",
    });

    const [isMuted, setIsMuted] = useState(false);
    const [speakerOn, setSpeakerOn] = useState(true);
    const [isConnecting, setIsConnecting] = useState(false);

    const [notifications, setNotifications] = useState([
        {
            id: "initial-1",
            title: "Voice Guard Active",
            message: "Real-time AI voice deepfake detection system initialized.",
            type: "success",
            time: "Just now",
            unread: true,
        },
    ]);

    const [toasts, setToasts] = useState([]);

    const wsRef = useRef(null);
    const audioCapture = useAudioCapture();
    const detection = useDetection();

    // Toast helper
    const showToast = useCallback((message, type = "info", title = null, duration = 4000) => {
        const id = `toast-${Date.now()}-${Math.random()}`;
        setToasts((prev) => [...prev, { id, message, type, title, duration }]);

        if (duration > 0) {
            setTimeout(() => {
                setToasts((prev) => prev.filter((t) => t.id !== id));
            }, duration);
        }
    }, []);

    const removeToast = useCallback((id) => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
    }, []);

    // Notification helper
    const addNotification = useCallback((title, message, type = "info") => {
        const id = `notif-${Date.now()}`;
        const time = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
        setNotifications((prev) => [
            { id, title, message, type, time, unread: true },
            ...prev.slice(0, 49),
        ]);
    }, []);

    const clearNotifications = useCallback(() => {
        setNotifications([]);
    }, []);

    // Refresh history & stats from backend
    const refreshHistory = useCallback(async () => {
        try {
            const data = await api.getCallHistory();
            if (data?.calls) {
                setCallHistory(data.calls);
            }
        } catch (err) {
            console.warn("Could not fetch call history from backend:", err);
        }
    }, []);

    const refreshStats = useCallback(async () => {
        try {
            const data = await api.getCallStats();
            if (data?.stats) {
                setCallStats(data.stats);
            }
        } catch (err) {
            console.warn("Could not fetch call stats from backend:", err);
        }
    }, []);

    useEffect(() => {
        refreshHistory();
        refreshStats();
    }, [refreshHistory, refreshStats]);

    // High risk alert trigger
    useEffect(() => {
        if (detection.riskLevel === "HIGH" && activeCall) {
            showToast(
                `High probability of AI-generated voice detected (${detection.aiProbability.toFixed(1)}%)`,
                "warning",
                "Voice Alert"
            );
            addNotification(
                "Suspicious Voice Detected",
                `Call with ${activeCall.caller_id} flagged with ${detection.aiProbability.toFixed(1)}% AI voice confidence.`,
                "danger"
            );
        }
    }, [detection.riskLevel, activeCall, detection.aiProbability, showToast, addNotification]);

    // Start Protected Call
    const startProtectedCall = useCallback(
        async (callerId = "demo-caller", receiverId = "demo-user") => {
            setIsConnecting(true);
            detection.resetDetection();

            try {
                // 1. Create Call Session on Backend
                const createRes = await api.createCall(callerId, receiverId);
                const callData = createRes.call;
                setActiveCall(callData);

                // 2. Transition through lifecycle
                await api.acceptCall(callData.call_id);
                await api.connectCall(callData.call_id);
                const startRes = await api.startCall(callData.call_id);
                setActiveCall(startRes.call);

                // 3. Connect WebSocket
                const ws = new AudioWebSocket();
                wsRef.current = ws;

                ws.onMessage((msg) => {
                    detection.handleMessage(msg);
                });

                ws.onError((err) => {
                    console.error("Audio WebSocket error:", err);
                    showToast("Audio stream connection issue.", "error");
                });

                await ws.connect(callData.call_id);

                // 4. Start Microphone Capture
                await audioCapture.startCapture((audioBuffer) => {
                    if (ws.isConnected() && !isMuted) {
                        try {
                            ws.sendAudio(audioBuffer);
                        } catch (err) {
                            console.error("Failed to send audio buffer:", err);
                        }
                    }
                });

                detection.startAnalysis();
                setIsConnecting(false);

                showToast("Protected call connected. Live voice monitoring is active.", "success");
                addNotification(
                    "Call Started",
                    `Protected session established with ${callerId}. AI Voice Guard active.`,
                    "success"
                );
            } catch (error) {
                console.error("Failed to start protected call:", error);
                setIsConnecting(false);

                if (audioCapture.isCapturing) {
                    audioCapture.stopCapture();
                }
                if (wsRef.current) {
                    wsRef.current.disconnect();
                    wsRef.current = null;
                }

                showToast(
                    error?.message || "Failed to establish protected call. Please check microphone permissions and backend.",
                    "error",
                    "Call Error"
                );
                throw error;
            }
        },
        [audioCapture, detection, isMuted, showToast, addNotification]
    );

    // End Protected Call
    const endProtectedCall = useCallback(async () => {
        const currentCall = activeCall;

        // Stop Audio Capture
        if (audioCapture.isCapturing) {
            audioCapture.stopCapture();
        }

        // Close WebSocket
        if (wsRef.current) {
            try {
                wsRef.current.endStream();
                wsRef.current.disconnect();
            } catch {}
            wsRef.current = null;
        }

        detection.stopAnalysis();

        // End Call on Backend
        if (currentCall?.call_id) {
            try {
                const endRes = await api.endCall(currentCall.call_id);
                setActiveCall(null);
                refreshHistory();
                refreshStats();

                showToast("Protected call ended.", "info");
                addNotification(
                    "Call Ended",
                    `Session with ${currentCall.caller_id} ended. Final verdict: ${endRes.call?.verdict || "Completed"}.`,
                    "info"
                );
            } catch (err) {
                console.warn("Backend endCall error:", err);
                setActiveCall(null);
            }
        } else {
            setActiveCall(null);
        }
    }, [activeCall, audioCapture, detection, refreshHistory, refreshStats, showToast, addNotification]);

    const toggleMute = useCallback(() => {
        setIsMuted((prev) => !prev);
    }, []);

    const toggleSpeaker = useCallback(() => {
        setSpeakerOn((prev) => !prev);
    }, []);

    const value = {
        activeCall,
        callHistory,
        callStats,
        isConnecting,
        isMuted,
        speakerOn,
        notifications,
        toasts,

        // Audio & Detection
        audioLevel: audioCapture.audioLevel,
        isCapturing: audioCapture.isCapturing,
        captureError: audioCapture.error,
        detection,

        // Actions
        startProtectedCall,
        endProtectedCall,
        toggleMute,
        toggleSpeaker,
        showToast,
        removeToast,
        addNotification,
        clearNotifications,
        refreshHistory,
        refreshStats,
    };

    return <CallContext.Provider value={value}>{children}</CallContext.Provider>;
}

export function useCall() {
    const context = useContext(CallContext);
    if (!context) {
        throw new Error("useCall must be used within a CallProvider");
    }
    return context;
}

export default CallContext;

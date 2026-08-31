import React, { useState, useEffect } from "react";
import {
    Activity,
    CheckCircle2,
    Cpu,
    Database,
    HardDrive,
    Mic,
    Radio,
    RefreshCw,
    Server,
    ShieldCheck,
    Sliders,
    Wifi,
    XCircle,
} from "lucide-react";

import api from "../services/api";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import StatusBadge from "../components/ui/StatusBadge";
import useCall from "../hooks/useCall";


function SettingsPage() {
    const { showToast } = useCall();

    const [audioDevices, setAudioDevices] = useState([]);
    const [selectedDevice, setSelectedDevice] = useState("default");
    const [noiseSuppression, setNoiseSuppression] = useState(true);
    const [echoCancellation, setEchoCancellation] = useState(true);

    const [apiUrl, setApiUrl] = useState(import.meta.env?.VITE_API_BASE_URL || "http://localhost:8000");
    const [wsUrl, setWsUrl] = useState(import.meta.env?.VITE_WS_BASE_URL || "ws://localhost:8000");

    const [connectionStatus, setConnectionStatus] = useState("idle"); // idle, testing, healthy, error
    const [serverLatency, setServerLatency] = useState(null);

    // Enumerate audio devices
    useEffect(() => {
        const fetchDevices = async () => {
            try {
                if (navigator.mediaDevices?.enumerateDevices) {
                    const devices = await navigator.mediaDevices.enumerateDevices();
                    const audioInputs = devices.filter((d) => d.kind === "audioinput");
                    setAudioDevices(audioInputs);
                }
            } catch (err) {
                console.warn("Could not enumerate audio devices:", err);
            }
        };

        fetchDevices();
    }, []);

    // Test Backend Connection
    const handleTestConnection = async () => {
        setConnectionStatus("testing");
        setServerLatency(null);

        const startTime = performance.now();
        try {
            const res = await api.checkHealth();
            const latency = Math.round(performance.now() - startTime);
            setServerLatency(latency);

            if (res?.status === "healthy" || res?.status === "running") {
                setConnectionStatus("healthy");
                showToast(`Backend connection healthy (${latency}ms)`, "success", "Server Online");
            } else {
                setConnectionStatus("error");
                showToast("Backend returned non-healthy response.", "warning");
            }
        } catch (err) {
            setConnectionStatus("error");
            showToast("Failed to connect to backend. Please verify FastAPI is running.", "error", "Connection Failed");
        }
    };

    return (
        <div className="settings-page animate-fade-in" style={{ maxWidth: "860px", margin: "0 auto" }}>
            <div style={{ marginBottom: "1.75rem" }}>
                <h2 style={{ fontSize: "1.5rem", fontWeight: 800 }}>System & Audio Settings</h2>
                <p style={{ color: "var(--text-dim)", fontSize: "0.875rem" }}>
                    Configure microphone capture, AI classification thresholds, and server telemetry
                </p>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                {/* 1. Microphone & Audio Hardware */}
                <Card
                    title="Audio Hardware & Capture"
                    description="Configure browser input device and acoustic preprocessing"
                    icon={Mic}
                >
                    <div className="form-group">
                        <label className="form-label" htmlFor="mic-select">
                            Input Microphone Device
                        </label>
                        <select
                            id="mic-select"
                            className="form-select"
                            value={selectedDevice}
                            onChange={(e) => setSelectedDevice(e.target.value)}
                        >
                            <option value="default">Default System Microphone</option>
                            {audioDevices.map((device, idx) => (
                                <option key={device.deviceId || idx} value={device.deviceId}>
                                    {device.label || `Microphone ${idx + 1}`}
                                </option>
                            ))}
                        </select>
                        <span className="form-hint">
                            Audio will automatically be resampled to 16,000 Hz Mono Float32 PCM.
                        </span>
                    </div>

                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginTop: "1rem" }}>
                        <div className="form-toggle">
                            <div>
                                <strong style={{ fontSize: "0.875rem", display: "block" }}>Noise Suppression</strong>
                                <span style={{ fontSize: "0.75rem", color: "var(--text-dim)" }}>
                                    Filter ambient background hiss
                                </span>
                            </div>
                            <div
                                className={`toggle-switch ${noiseSuppression ? "active" : ""}`}
                                onClick={() => setNoiseSuppression((v) => !v)}
                            >
                                <div className="toggle-knob" />
                            </div>
                        </div>

                        <div className="form-toggle">
                            <div>
                                <strong style={{ fontSize: "0.875rem", display: "block" }}>Echo Cancellation</strong>
                                <span style={{ fontSize: "0.75rem", color: "var(--text-dim)" }}>
                                    Prevent acoustic feedback loop
                                </span>
                            </div>
                            <div
                                className={`toggle-switch ${echoCancellation ? "active" : ""}`}
                                onClick={() => setEchoCancellation((v) => !v)}
                            >
                                <div className="toggle-knob" />
                            </div>
                        </div>
                    </div>
                </Card>

                {/* 2. AI Risk Policy & Model Info */}
                <Card
                    title="AI Risk & Classification Thresholds"
                    description="Deepfake detection parameters and sensitivity policies"
                    icon={Sliders}
                >
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1rem", marginBottom: "1.25rem" }}>
                        <div style={{ padding: "1rem", backgroundColor: "var(--bg-card-subtle)", borderRadius: "var(--radius-md)" }}>
                            <span style={{ fontSize: "0.75rem", color: "var(--text-dim)", display: "block" }}>
                                Low Risk Threshold
                            </span>
                            <strong style={{ fontSize: "1.25rem", color: "var(--success-600)" }}>&lt; 40%</strong>
                            <span style={{ fontSize: "0.6875rem", color: "var(--text-dim)", display: "block", marginTop: "0.25rem" }}>
                                Classified as Authentic Human
                            </span>
                        </div>

                        <div style={{ padding: "1rem", backgroundColor: "var(--bg-card-subtle)", borderRadius: "var(--radius-md)" }}>
                            <span style={{ fontSize: "0.75rem", color: "var(--text-dim)", display: "block" }}>
                                Medium Risk Range
                            </span>
                            <strong style={{ fontSize: "1.25rem", color: "var(--warning-600)" }}>40% - 70%</strong>
                            <span style={{ fontSize: "0.6875rem", color: "var(--text-dim)", display: "block", marginTop: "0.25rem" }}>
                                Classified as Suspicious
                            </span>
                        </div>

                        <div style={{ padding: "1rem", backgroundColor: "var(--bg-card-subtle)", borderRadius: "var(--radius-md)" }}>
                            <span style={{ fontSize: "0.75rem", color: "var(--text-dim)", display: "block" }}>
                                High Risk Cutoff
                            </span>
                            <strong style={{ fontSize: "1.25rem", color: "var(--danger-600)" }}>&ge; 70%</strong>
                            <span style={{ fontSize: "0.6875rem", color: "var(--text-dim)", display: "block", marginTop: "0.25rem" }}>
                                Triggers Threat Alert
                            </span>
                        </div>
                    </div>

                    <div style={{ padding: "1rem", backgroundColor: "var(--bg-card-subtle)", borderRadius: "var(--radius-md)" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.375rem" }}>
                            <ShieldCheck size={18} color="var(--primary-600)" />
                            <strong>Acoustic Model: Hemgg/Deepfake-audio-detection</strong>
                        </div>
                        <p style={{ fontSize: "0.8125rem", color: "var(--text-dim)" }}>
                            Evaluates mel-spectrogram acoustic features across 2-second sequential audio chunks with a 5-chunk rolling history filter.
                        </p>
                    </div>
                </Card>

                {/* 3. Backend & Network Configuration */}
                <Card
                    title="Backend Server Telemetry"
                    description="API endpoints and real-time WebSocket connection test"
                    icon={Server}
                    action={
                        <Button
                            variant="secondary"
                            size="small"
                            icon={RefreshCw}
                            loading={connectionStatus === "testing"}
                            onClick={handleTestConnection}
                        >
                            Test Server Health
                        </Button>
                    }
                >
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                        <div className="form-group">
                            <label className="form-label">REST API Base URL</label>
                            <input
                                className="form-input"
                                type="text"
                                value={apiUrl}
                                onChange={(e) => setApiUrl(e.target.value)}
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Audio WebSocket URL</label>
                            <input
                                className="form-input"
                                type="text"
                                value={wsUrl}
                                onChange={(e) => setWsUrl(e.target.value)}
                            />
                        </div>
                    </div>

                    {connectionStatus !== "idle" && (
                        <div
                            style={{
                                padding: "0.875rem 1.125rem",
                                borderRadius: "var(--radius-md)",
                                backgroundColor:
                                    connectionStatus === "healthy"
                                        ? "var(--success-50)"
                                        : connectionStatus === "error"
                                        ? "var(--danger-50)"
                                        : "var(--primary-50)",
                                border:
                                    connectionStatus === "healthy"
                                        ? "1px solid var(--success-100)"
                                        : connectionStatus === "error"
                                        ? "1px solid var(--danger-100)"
                                        : "1px solid var(--primary-100)",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                            }}
                        >
                            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                                {connectionStatus === "healthy" ? (
                                    <CheckCircle2 size={18} color="var(--success-600)" />
                                ) : connectionStatus === "error" ? (
                                    <XCircle size={18} color="var(--danger-600)" />
                                ) : (
                                    <RefreshCw size={18} className="status-icon-spin" color="var(--primary-600)" />
                                )}
                                <strong
                                    style={{
                                        fontSize: "0.875rem",
                                        color:
                                            connectionStatus === "healthy"
                                                ? "var(--success-700)"
                                                : connectionStatus === "error"
                                                ? "var(--danger-700)"
                                                : "var(--primary-700)",
                                    }}
                                >
                                    {connectionStatus === "healthy"
                                        ? "FastAPI Backend is Online and Healthy"
                                        : connectionStatus === "error"
                                        ? "Could not reach FastAPI backend"
                                        : "Testing server response..."}
                                </strong>
                            </div>

                            {serverLatency !== null && (
                                <span style={{ fontSize: "0.8125rem", fontWeight: 700, color: "var(--success-700)" }}>
                                    {serverLatency} ms latency
                                </span>
                            )}
                        </div>
                    )}
                </Card>
            </div>
        </div>
    );
}

export default SettingsPage;

import React, { useState } from "react";
import {
    Activity,
    AlertTriangle,
    Brain,
    CheckCircle2,
    Mic,
    MicOff,
    Phone,
    PhoneCall,
    PhoneOff,
    Radio,
    ShieldAlert,
    ShieldCheck,
    Volume2,
    VolumeX,
} from "lucide-react";

import useCall from "../hooks/useCall";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import StatusBadge from "../components/ui/StatusBadge";
import CallerCard from "../components/call/CallerCard";
import CallTimer from "../components/call/CallTimer";
import VoiceWaveform from "../components/call/VoiceWaveform";
import AudioLevelMeter from "../components/call/AudioLevelMeter";
import CallControls from "../components/call/CallControls";
import ProbabilityGauge from "../components/ui/ProbabilityGauge";
import DetectionScore from "../components/Detection/DetectionScore";
import RiskIndicator from "../components/Detection/RiskIndicator";
import AnalysisStatus from "../components/Detection/AnalysisStatus";
import WarningPanel from "../components/Detection/WarningPanel";
import AnalysisGraph from "../components/Detection/AnalysisGraph";
import { formatDuration } from "../utils/formatters";


function ActiveCall({ onNavigateToHistory }) {
    const {
        activeCall,
        isConnecting,
        isMuted,
        speakerOn,
        audioLevel,
        isCapturing,
        captureError,
        detection,
        startProtectedCall,
        endProtectedCall,
        toggleMute,
        toggleSpeaker,
        showToast,
    } = useCall();

    const [callerNameInput, setCallerNameInput] = useState("Target Call +1 (555) 349-2041");
    const [warningDismissed, setWarningDismissed] = useState(false);

    const handleStartCall = async (e) => {
        e?.preventDefault();
        setWarningDismissed(false);
        try {
            await startProtectedCall(callerNameInput, "Security-Operator");
        } catch (err) {
            console.error("Start call failed:", err);
        }
    };

    const handleEndCall = async () => {
        try {
            await endProtectedCall();
        } catch (err) {
            console.error("End call failed:", err);
        }
    };

    // --------------------------------------------------------------------------
    // 1. PRE-CALL IDLE STATE
    // --------------------------------------------------------------------------
    if (!activeCall) {
        return (
            <div className="active-call-idle animate-fade-in">
                <div
                    style={{
                        maxWidth: "760px",
                        margin: "0 auto",
                        display: "flex",
                        flexDirection: "column",
                        gap: "1.5rem",
                    }}
                >
                    <div
                        className="app-card app-card-padding-large"
                        style={{
                            textAlign: "center",
                            background: "linear-gradient(180deg, #FFFFFF 0%, #F8FAFC 100%)",
                        }}
                    >
                        <div
                            style={{
                                width: "72px",
                                height: "72px",
                                borderRadius: "var(--radius-full)",
                                background: "var(--primary-gradient)",
                                color: "#FFFFFF",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                margin: "0 auto 1.25rem",
                                boxShadow: "0 8px 24px var(--primary-glow)",
                            }}
                        >
                            <ShieldCheck size={38} />
                        </div>

                        <h2 style={{ fontSize: "1.75rem", fontWeight: 800, letterSpacing: "-0.02em" }}>
                            Real-Time Protected Call
                        </h2>
                        <p
                            style={{
                                color: "var(--text-dim)",
                                fontSize: "0.9375rem",
                                maxWidth: "480px",
                                margin: "0.5rem auto 1.75rem",
                            }}
                        >
                            Connect a live voice session. Browser audio is captured, resampled to 16 kHz PCM, and analyzed in real-time by the AI deepfake detector.
                        </p>

                        <form onSubmit={handleStartCall} style={{ maxWidth: "420px", margin: "0 auto 1.5rem" }}>
                            <div className="form-group" style={{ textAlign: "left" }}>
                                <label className="form-label" htmlFor="idle-caller-input">
                                    Caller Identity or Phone Number
                                </label>
                                <input
                                    id="idle-caller-input"
                                    className="form-input"
                                    type="text"
                                    value={callerNameInput}
                                    onChange={(e) => setCallerNameInput(e.target.value)}
                                    placeholder="e.g. CEO Voice Verification"
                                    required
                                />
                            </div>

                            <Button
                                variant="primary"
                                size="large"
                                fullWidth
                                type="submit"
                                loading={isConnecting}
                                icon={PhoneCall}
                            >
                                {isConnecting ? "Connecting to AI Guard..." : "Start Protected Call"}
                            </Button>
                        </form>

                        {captureError && (
                            <div
                                style={{
                                    padding: "0.75rem 1rem",
                                    backgroundColor: "var(--danger-50)",
                                    border: "1px solid var(--danger-100)",
                                    borderRadius: "var(--radius-md)",
                                    color: "var(--danger-700)",
                                    fontSize: "0.8125rem",
                                    display: "inline-flex",
                                    alignItems: "center",
                                    gap: "0.5rem",
                                }}
                            >
                                <AlertTriangle size={16} />
                                <span>Microphone Error: {captureError}</span>
                            </div>
                        )}
                    </div>

                    {/* Features checklist */}
                    <div className="responsive-grid grid-cols-3">
                        <div className="app-card app-card-padding-small">
                            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.375rem" }}>
                                <CheckCircle2 size={16} color="var(--success-600)" />
                                <strong style={{ fontSize: "0.875rem" }}>Microphone PCM</strong>
                            </div>
                            <p style={{ fontSize: "0.75rem", color: "var(--text-dim)" }}>
                                Live 16 kHz mono resampling directly from browser stream.
                            </p>
                        </div>

                        <div className="app-card app-card-padding-small">
                            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.375rem" }}>
                                <Brain size={16} color="var(--primary-600)" />
                                <strong style={{ fontSize: "0.875rem" }}>AI Deepfake Model</strong>
                            </div>
                            <p style={{ fontSize: "0.75rem", color: "var(--text-dim)" }}>
                                Hemgg/Deepfake acoustic classification pipeline.
                            </p>
                        </div>

                        <div className="app-card app-card-padding-small">
                            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.375rem" }}>
                                <ShieldAlert size={16} color="var(--warning-600)" />
                                <strong style={{ fontSize: "0.875rem" }}>Risk Engine</strong>
                            </div>
                            <p style={{ fontSize: "0.75rem", color: "var(--text-dim)" }}>
                                Multi-chunk rolling window with instant threat alerts.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    // --------------------------------------------------------------------------
    // 2. ACTIVE LIVE CALL STATE
    // --------------------------------------------------------------------------
    const isHighThreat = detection.riskLevel === "HIGH" && !warningDismissed;

    return (
        <div className="active-call-live animate-fade-in" style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            {/* Security Threat Alert (if AI detected) */}
            {isHighThreat && (
                <WarningPanel
                    visible={true}
                    aiProbability={detection.aiProbability}
                    verdict={detection.verdict}
                    onDismiss={() => setWarningDismissed(true)}
                    onEndCall={handleEndCall}
                />
            )}

            {/* Top Bar: Caller Info & Status */}
            <div
                className="app-card app-card-padding-medium"
                style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    flexWrap: "wrap",
                    gap: "1.25rem",
                }}
            >
                <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                    <div className="caller-avatar-wrapper">
                        <div className="caller-avatar">
                            {activeCall.caller_id ? activeCall.caller_id.charAt(0).toUpperCase() : "C"}
                        </div>
                        <span className="caller-active-dot" />
                    </div>

                    <div>
                        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                            <h2 style={{ fontSize: "1.25rem", fontWeight: 700 }}>{activeCall.caller_id}</h2>
                            <StatusBadge status={detection.riskLevel} pulse />
                        </div>
                        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginTop: "0.25rem", fontSize: "0.8125rem", color: "var(--text-dim)" }}>
                            <span>Session: <code>{activeCall.call_id?.slice(0, 8)}...</code></span>
                            <span>•</span>
                            <span style={{ color: "var(--success-600)", fontWeight: 600 }}>Real-Time Guard Online</span>
                        </div>
                    </div>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                    <div style={{ textAlign: "right" }}>
                        <span style={{ fontSize: "0.6875rem", color: "var(--text-light)", textTransform: "uppercase", fontWeight: 700, display: "block" }}>
                            Call Duration
                        </span>
                        <CallTimer active={true} />
                    </div>

                    <Button variant="danger" size="medium" icon={PhoneOff} onClick={handleEndCall}>
                        End Call
                    </Button>
                </div>
            </div>

            {/* Real-Time Detection Grid (3 Columns) */}
            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1.3fr 1fr",
                    gap: "1.5rem",
                    alignItems: "stretch",
                }}
            >
                {/* 1. Probability Gauge */}
                <ProbabilityGauge
                    aiProbability={detection.aiProbability}
                    size="large"
                    showDescription={true}
                />

                {/* 2. Audio Live Visualizer & Dual Bar */}
                <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                    <Card
                        title="Live Voice Waveform"
                        description="Audio volume & acoustic characteristics"
                        icon={Activity}
                    >
                        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                            <VoiceWaveform active={isCapturing && !isMuted} audioLevel={audioLevel / 100} bars={36} />

                            <AudioLevelMeter
                                level={isMuted ? 0 : audioLevel}
                                label={isMuted ? "Microphone Muted" : "Microphone Input Level"}
                                showValue={true}
                            />
                        </div>
                    </Card>

                    <DetectionScore
                        aiProbability={detection.aiProbability}
                        humanProbability={detection.humanProbability}
                    />
                </div>

                {/* 3. Risk Level & Status */}
                <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                    <RiskIndicator
                        riskLevel={detection.riskLevel}
                        aiProbability={detection.aiProbability}
                    />

                    <AnalysisStatus
                        status={detection.isAnalyzing ? "analyzing" : "listening"}
                        aiProbability={detection.aiProbability}
                    />
                </div>
            </div>

            {/* Bottom Section: Timeline & Statistics */}
            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "2fr 1fr",
                    gap: "1.5rem",
                    alignItems: "stretch",
                }}
            >
                <AnalysisGraph
                    history={detection.latestResult?.ai_history || [detection.aiProbability / 100]}
                    maxAi={detection.maxAiProbability / 100}
                />

                {/* Call Statistics & Controls */}
                <Card
                    title="Live Call Telemetry"
                    icon={Radio}
                >
                    <div style={{ display: "flex", flexDirection: "column", gap: "0.875rem" }}>
                        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.8125rem", borderBottom: "1px solid var(--border-subtle)", paddingBottom: "0.5rem" }}>
                            <span style={{ color: "var(--text-dim)" }}>Audio Chunks:</span>
                            <strong>{detection.chunksAnalyzed} analyzed</strong>
                        </div>

                        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.8125rem", borderBottom: "1px solid var(--border-subtle)", paddingBottom: "0.5rem" }}>
                            <span style={{ color: "var(--text-dim)" }}>Peak AI Score:</span>
                            <strong style={{ color: detection.maxAiProbability >= 50 ? "var(--danger-600)" : "var(--success-600)" }}>
                                {detection.maxAiProbability.toFixed(1)}%
                            </strong>
                        </div>

                        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.8125rem", borderBottom: "1px solid var(--border-subtle)", paddingBottom: "0.5rem" }}>
                            <span style={{ color: "var(--text-dim)" }}>Sample Rate:</span>
                            <strong>16,000 Hz (Resampled)</strong>
                        </div>

                        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.8125rem", paddingBottom: "0.25rem" }}>
                            <span style={{ color: "var(--text-dim)" }}>Transport:</span>
                            <span style={{ color: "var(--success-600)", fontWeight: 700 }}>WebSocket Binary Stream</span>
                        </div>

                        <div style={{ marginTop: "0.75rem", display: "flex", gap: "0.5rem" }}>
                            <Button
                                variant="secondary"
                                size="medium"
                                fullWidth
                                icon={isMuted ? MicOff : Mic}
                                onClick={toggleMute}
                            >
                                {isMuted ? "Unmute" : "Mute"}
                            </Button>

                            <Button
                                variant="secondary"
                                size="medium"
                                fullWidth
                                icon={speakerOn ? Volume2 : VolumeX}
                                onClick={toggleSpeaker}
                            >
                                {speakerOn ? "Speaker" : "Muted"}
                            </Button>
                        </div>
                    </div>
                </Card>
            </div>
        </div>
    );
}

export default ActiveCall;

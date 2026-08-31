import React, { useState } from "react";
import {
    Activity,
    AlertTriangle,
    BarChart3,
    Brain,
    CheckCircle2,
    Phone,
    PhoneCall,
    Plus,
    RefreshCw,
    ShieldAlert,
    ShieldCheck,
    Users,
} from "lucide-react";

import useCall from "../hooks/useCall";
import Card from "../components/ui/Card";
import StatCard from "../components/ui/StatCard";
import Button from "../components/ui/Button";
import StatusBadge from "../components/ui/StatusBadge";
import EmptyState from "../components/ui/EmptyState";
import Modal from "../components/ui/Modal";
import { formatDuration, formatTimestamp, formatDate, formatPercentage } from "../utils/formatters";


function Dashboard({ onNavigateToCall }) {
    const {
        activeCall,
        callHistory,
        callStats,
        isConnecting,
        startProtectedCall,
        refreshHistory,
        refreshStats,
        detection,
    } = useCall();

    const [isRefreshing, setIsRefreshing] = useState(false);
    const [selectedCall, setSelectedCall] = useState(null);
    const [isQuickCallModalOpen, setIsQuickCallModalOpen] = useState(false);
    const [callerInput, setCallerInput] = useState("Caller +1 (555) 234-5678");

    const handleRefresh = async () => {
        setIsRefreshing(true);
        await Promise.all([refreshHistory(), refreshStats()]);
        setTimeout(() => setIsRefreshing(false), 400);
    };

    const handleStartCallSubmit = async (e) => {
        e.preventDefault();
        setIsQuickCallModalOpen(false);
        try {
            await startProtectedCall(callerInput, "Security-Operator");
            onNavigateToCall?.();
        } catch (err) {
            console.error("Start call error:", err);
        }
    };

    const recentCalls = callHistory.slice(0, 5);

    return (
        <div className="dashboard-page animate-fade-in">
            {/* -------------------------------------------------------------
                Top Header Banner
            ------------------------------------------------------------- */}
            <div
                style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    flexWrap: "wrap",
                    gap: "1rem",
                    marginBottom: "1.75rem",
                }}
            >
                <div>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.25rem" }}>
                        <h2 style={{ fontSize: "1.5rem", fontWeight: 800 }}>Voice Security Dashboard</h2>
                        <span className="status-badge status-badge-active status-badge-small">
                            LIVE GUARD ACTIVE
                        </span>
                    </div>
                    <p style={{ color: "var(--text-dim)", fontSize: "0.875rem" }}>
                        Real-time AI voice cloning & deepfake protection overview
                    </p>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                    <Button
                        variant="secondary"
                        size="medium"
                        icon={RefreshCw}
                        loading={isRefreshing}
                        onClick={handleRefresh}
                        aria-label="Refresh dashboard data"
                    >
                        Refresh
                    </Button>

                    <Button
                        variant="primary"
                        size="medium"
                        icon={activeCall ? PhoneCall : Plus}
                        onClick={() => {
                            if (activeCall) {
                                onNavigateToCall?.();
                            } else {
                                setIsQuickCallModalOpen(true);
                            }
                        }}
                    >
                        {activeCall ? "Return to Active Call" : "Start Protected Call"}
                    </Button>
                </div>
            </div>

            {/* -------------------------------------------------------------
                Active Call Banner (If call is active)
            ------------------------------------------------------------- */}
            {activeCall && (
                <div
                    className="app-card app-card-padding-medium animate-slide-down"
                    style={{
                        marginBottom: "1.75rem",
                        backgroundColor:
                            detection.riskLevel === "HIGH" ? "var(--danger-50)" : "var(--primary-50)",
                        borderColor:
                            detection.riskLevel === "HIGH" ? "var(--danger-500)" : "var(--primary-300)",
                        borderWidth: "1.5px",
                    }}
                >
                    <div
                        style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            flexWrap: "wrap",
                            gap: "1rem",
                        }}
                    >
                        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                            <div
                                style={{
                                    width: "48px",
                                    height: "48px",
                                    borderRadius: "var(--radius-full)",
                                    backgroundColor:
                                        detection.riskLevel === "HIGH" ? "var(--danger-500)" : "var(--primary-600)",
                                    color: "#FFFFFF",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                }}
                            >
                                <PhoneCall size={24} className="status-icon-spin" />
                            </div>
                            <div>
                                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                                    <strong style={{ fontSize: "1.0625rem" }}>
                                        Active Protected Call: {activeCall.caller_id}
                                    </strong>
                                    <StatusBadge status={detection.riskLevel} pulse />
                                </div>
                                <span style={{ fontSize: "0.8125rem", color: "var(--text-muted)" }}>
                                    AI Confidence: <strong>{detection.aiProbability.toFixed(1)}%</strong> • Verdict: <strong>{detection.verdict}</strong>
                                </span>
                            </div>
                        </div>

                        <Button variant="primary" size="medium" onClick={onNavigateToCall}>
                            Open Live Call Monitor
                        </Button>
                    </div>
                </div>
            )}

            {/* -------------------------------------------------------------
                Metrics Grid (StatCards)
            ------------------------------------------------------------- */}
            <div className="responsive-grid grid-cols-4" style={{ marginBottom: "2rem" }}>
                <StatCard
                    title="Total Protected Calls"
                    value={String(callStats.total_calls || callHistory.length)}
                    description="Calls monitored by AI Guard"
                    icon="calls"
                />

                <StatCard
                    title="AI Deepfakes Detected"
                    value={String(callStats.ai_detected_calls || callHistory.filter(c => c.max_ai_probability >= 0.5).length)}
                    description="Synthetic voices flagged"
                    icon="ai"
                    variant={callStats.ai_detected_calls > 0 ? "warning" : "default"}
                />

                <StatCard
                    title="Genuine Human Calls"
                    value={String(callStats.human_calls || callHistory.filter(c => c.chunks_analyzed > 0 && c.max_ai_probability < 0.5).length)}
                    description="Verified authentic voices"
                    icon="protection"
                />

                <StatCard
                    title="Avg AI Probability"
                    value={`${callStats.average_ai_percentage || 0}%`}
                    description="Across all analyzed audio"
                    icon="activity"
                />
            </div>

            {/* -------------------------------------------------------------
                Main Dashboard Two-Column Layout
            ------------------------------------------------------------- */}
            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "2fr 1fr",
                    gap: "1.5rem",
                    alignItems: "start",
                }}
            >
                {/* Left Column: Recent Calls Table */}
                <Card
                    title="Recent Call Detections"
                    description="Latest calls analyzed in real-time"
                    action={
                        <Button
                            variant="ghost"
                            size="small"
                            onClick={() => onNavigateToCall?.("history")}
                        >
                            View All History
                        </Button>
                    }
                >
                    {recentCalls.length === 0 ? (
                        <EmptyState
                            icon="calls"
                            title="No calls analyzed yet"
                            description="Start your first protected call to begin real-time voice classification."
                            action={
                                <Button
                                    variant="primary"
                                    size="small"
                                    onClick={() => setIsQuickCallModalOpen(true)}
                                >
                                    Start Call
                                </Button>
                            }
                        />
                    ) : (
                        <div className="data-table-container">
                            <table className="data-table">
                                <thead>
                                    <tr>
                                        <th>Caller</th>
                                        <th>Duration</th>
                                        <th>AI Score</th>
                                        <th>Risk Level</th>
                                        <th>Verdict</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {recentCalls.map((call) => {
                                        const aiPct = (call.max_ai_probability || call.latest_ai_probability || 0) * 100;
                                        return (
                                            <tr key={call.call_id}>
                                                <td>
                                                    <strong>{call.caller_id}</strong>
                                                    <div style={{ fontSize: "0.6875rem", color: "var(--text-dim)" }}>
                                                        {formatDate(call.created_at)} • {formatTimestamp(call.created_at)}
                                                    </div>
                                                </td>
                                                <td>{formatDuration(call.duration_seconds)}</td>
                                                <td>
                                                    <span
                                                        style={{
                                                            fontWeight: 700,
                                                            color:
                                                                aiPct >= 70
                                                                    ? "var(--danger-600)"
                                                                    : aiPct >= 40
                                                                    ? "var(--warning-600)"
                                                                    : "var(--success-600)",
                                                        }}
                                                    >
                                                        {aiPct.toFixed(1)}%
                                                    </span>
                                                </td>
                                                <td>
                                                    <StatusBadge status={call.risk_level || "LOW"} size="small" />
                                                </td>
                                                <td style={{ fontSize: "0.8125rem", color: "var(--text-muted)" }}>
                                                    {call.verdict}
                                                </td>
                                                <td>
                                                    <Button
                                                        variant="ghost"
                                                        size="small"
                                                        onClick={() => setSelectedCall(call)}
                                                    >
                                                        Details
                                                    </Button>
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    )}
                </Card>

                {/* Right Column: AI Engine Status & Quick Protection Panel */}
                <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                    <Card
                        title="AI Defense Engine"
                        description="Deepfake detection pipeline"
                        icon={Brain}
                    >
                        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                            <div
                                style={{
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "space-between",
                                    padding: "0.75rem",
                                    backgroundColor: "var(--bg-card-subtle)",
                                    borderRadius: "var(--radius-md)",
                                }}
                            >
                                <span style={{ fontSize: "0.8125rem", color: "var(--text-dim)" }}>Model</span>
                                <strong style={{ fontSize: "0.8125rem" }}>Hemgg/Deepfake-audio</strong>
                            </div>

                            <div
                                style={{
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "space-between",
                                    padding: "0.75rem",
                                    backgroundColor: "var(--bg-card-subtle)",
                                    borderRadius: "var(--radius-md)",
                                }}
                            >
                                <span style={{ fontSize: "0.8125rem", color: "var(--text-dim)" }}>Sampling Rate</span>
                                <strong style={{ fontSize: "0.8125rem" }}>16,000 Hz PCM</strong>
                            </div>

                            <div
                                style={{
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "space-between",
                                    padding: "0.75rem",
                                    backgroundColor: "var(--bg-card-subtle)",
                                    borderRadius: "var(--radius-md)",
                                }}
                            >
                                <span style={{ fontSize: "0.8125rem", color: "var(--text-dim)" }}>VAD Filter</span>
                                <strong style={{ fontSize: "0.8125rem", color: "var(--success-600)" }}>Active (RMS 0.01)</strong>
                            </div>

                            <div
                                style={{
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "space-between",
                                    padding: "0.75rem",
                                    backgroundColor: "var(--bg-card-subtle)",
                                    borderRadius: "var(--radius-md)",
                                }}
                            >
                                <span style={{ fontSize: "0.8125rem", color: "var(--text-dim)" }}>Rolling Window</span>
                                <strong style={{ fontSize: "0.8125rem" }}>5 Chunks (10s)</strong>
                            </div>
                        </div>
                    </Card>

                    <Card
                        title="Voice Protection Status"
                        icon={ShieldCheck}
                    >
                        <div style={{ textAlign: "center", padding: "0.5rem 0" }}>
                            <div
                                style={{
                                    width: "60px",
                                    height: "60px",
                                    borderRadius: "var(--radius-full)",
                                    backgroundColor: "var(--success-50)",
                                    color: "var(--success-600)",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    margin: "0 auto 1rem",
                                }}
                            >
                                <ShieldCheck size={32} />
                            </div>
                            <h4 style={{ fontSize: "1rem", fontWeight: 700, marginBottom: "0.25rem" }}>
                                Full Guard Enabled
                            </h4>
                            <p style={{ fontSize: "0.8125rem", color: "var(--text-dim)", marginBottom: "1.25rem" }}>
                                All active calls stream directly through AI acoustic classifier to flag voice clones.
                            </p>
                            <Button
                                variant="primary"
                                fullWidth
                                onClick={() => {
                                    if (activeCall) onNavigateToCall?.();
                                    else setIsQuickCallModalOpen(true);
                                }}
                            >
                                {activeCall ? "View Active Call" : "Start Protection Now"}
                            </Button>
                        </div>
                    </Card>
                </div>
            </div>

            {/* -------------------------------------------------------------
                Quick Call Modal
            ------------------------------------------------------------- */}
            <Modal
                isOpen={isQuickCallModalOpen}
                onClose={() => setIsQuickCallModalOpen(false)}
                title="Start Protected Voice Call"
                description="Initialize a secure session with live deepfake voice monitoring."
                icon={Phone}
            >
                <form onSubmit={handleStartCallSubmit}>
                    <div className="form-group">
                        <label className="form-label" htmlFor="caller-name">
                            Caller Name / Phone Number
                        </label>
                        <input
                            id="caller-name"
                            className="form-input"
                            type="text"
                            value={callerInput}
                            onChange={(e) => setCallerInput(e.target.value)}
                            placeholder="e.g. John Doe (+1 555-0192)"
                            required
                        />
                        <span className="form-hint">
                            Microphone permissions will be requested to analyze incoming audio in real-time.
                        </span>
                    </div>

                    <div style={{ display: "flex", justifyContent: "flex-end", gap: "0.75rem", marginTop: "1.5rem" }}>
                        <Button
                            variant="secondary"
                            type="button"
                            onClick={() => setIsQuickCallModalOpen(false)}
                        >
                            Cancel
                        </Button>
                        <Button
                            variant="primary"
                            type="submit"
                            loading={isConnecting}
                            icon={PhoneCall}
                        >
                            Connect Protected Call
                        </Button>
                    </div>
                </form>
            </Modal>

            {/* -------------------------------------------------------------
                Call Details Modal
            ------------------------------------------------------------- */}
            <Modal
                isOpen={selectedCall !== null}
                onClose={() => setSelectedCall(null)}
                title="Call Security Analysis Details"
                description={selectedCall ? `Session ID: ${selectedCall.call_id}` : ""}
                icon={ShieldAlert}
                size="large"
            >
                {selectedCall && (
                    <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                            <div style={{ padding: "0.875rem", backgroundColor: "var(--bg-card-subtle)", borderRadius: "var(--radius-md)" }}>
                                <span style={{ fontSize: "0.75rem", color: "var(--text-dim)", display: "block" }}>Caller</span>
                                <strong style={{ fontSize: "1rem" }}>{selectedCall.caller_id}</strong>
                            </div>
                            <div style={{ padding: "0.875rem", backgroundColor: "var(--bg-card-subtle)", borderRadius: "var(--radius-md)" }}>
                                <span style={{ fontSize: "0.75rem", color: "var(--text-dim)", display: "block" }}>Receiver / Operator</span>
                                <strong style={{ fontSize: "1rem" }}>{selectedCall.receiver_id}</strong>
                            </div>
                        </div>

                        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1rem" }}>
                            <div style={{ padding: "0.875rem", backgroundColor: "var(--bg-card-subtle)", borderRadius: "var(--radius-md)" }}>
                                <span style={{ fontSize: "0.75rem", color: "var(--text-dim)", display: "block" }}>Duration</span>
                                <strong>{formatDuration(selectedCall.duration_seconds)}</strong>
                            </div>
                            <div style={{ padding: "0.875rem", backgroundColor: "var(--bg-card-subtle)", borderRadius: "var(--radius-md)" }}>
                                <span style={{ fontSize: "0.75rem", color: "var(--text-dim)", display: "block" }}>Chunks Analyzed</span>
                                <strong>{selectedCall.chunks_analyzed}</strong>
                            </div>
                            <div style={{ padding: "0.875rem", backgroundColor: "var(--bg-card-subtle)", borderRadius: "var(--radius-md)" }}>
                                <span style={{ fontSize: "0.75rem", color: "var(--text-dim)", display: "block" }}>Risk Assessment</span>
                                <StatusBadge status={selectedCall.risk_level || "LOW"} size="small" />
                            </div>
                        </div>

                        <div style={{ padding: "1rem", backgroundColor: "var(--bg-card-subtle)", borderRadius: "var(--radius-md)" }}>
                            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.5rem" }}>
                                <span>Max AI Deepfake Probability:</span>
                                <strong style={{ color: (selectedCall.max_ai_probability || 0) >= 0.5 ? "var(--danger-600)" : "var(--success-600)" }}>
                                    {((selectedCall.max_ai_probability || 0) * 100).toFixed(1)}%
                                </strong>
                            </div>
                            <div className="detection-score-bar">
                                <div className="detection-human-bar" style={{ width: `${100 - (selectedCall.max_ai_probability || 0) * 100}%` }} />
                                <div className="detection-ai-bar" style={{ width: `${(selectedCall.max_ai_probability || 0) * 100}%` }} />
                            </div>
                            <div style={{ marginTop: "0.5rem", fontSize: "0.8125rem", color: "var(--text-dim)" }}>
                                Final Verdict: <strong>{selectedCall.verdict}</strong>
                            </div>
                        </div>
                    </div>
                )}
            </Modal>
        </div>
    );
}

export default Dashboard;

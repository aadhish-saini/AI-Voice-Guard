import React, { useState, useMemo } from "react";
import {
    Activity,
    AlertTriangle,
    Brain,
    Calendar,
    CheckCircle2,
    Clock,
    FileSearch,
    Filter,
    Phone,
    RefreshCw,
    Search,
    ShieldAlert,
    ShieldCheck,
    Trash2,
} from "lucide-react";

import useCall from "../hooks/useCall";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import StatusBadge from "../components/ui/StatusBadge";
import EmptyState from "../components/ui/EmptyState";
import Modal from "../components/ui/Modal";
import { formatDuration, formatTimestamp, formatDate, formatPercentage } from "../utils/formatters";


function CallHistory({ onNavigateToCall }) {
    const { callHistory, refreshHistory, activeCall } = useCall();

    const [searchTerm, setSearchTerm] = useState("");
    const [filterCategory, setFilterCategory] = useState("all"); // all, ai, human, high_risk
    const [sortBy, setSortBy] = useState("newest"); // newest, ai_score, duration
    const [selectedCall, setSelectedCall] = useState(null);
    const [isRefreshing, setIsRefreshing] = useState(false);

    const handleRefresh = async () => {
        setIsRefreshing(true);
        await refreshHistory();
        setTimeout(() => setIsRefreshing(false), 400);
    };

    // Filter & Sort Logic
    const filteredCalls = useMemo(() => {
        return callHistory
            .filter((call) => {
                // Search query matching
                const matchesSearch =
                    call.caller_id?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    call.call_id?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    call.verdict?.toLowerCase().includes(searchTerm.toLowerCase());

                if (!matchesSearch) return false;

                // Category filter
                const maxAi = call.max_ai_probability || call.latest_ai_probability || 0;
                if (filterCategory === "ai") {
                    return maxAi >= 0.5;
                }
                if (filterCategory === "human") {
                    return maxAi < 0.5 && call.chunks_analyzed > 0;
                }
                if (filterCategory === "high_risk") {
                    return call.risk_level === "HIGH";
                }

                return true;
            })
            .sort((a, b) => {
                if (sortBy === "ai_score") {
                    const aiA = a.max_ai_probability || 0;
                    const aiB = b.max_ai_probability || 0;
                    return aiB - aiA;
                }
                if (sortBy === "duration") {
                    return (b.duration_seconds || 0) - (a.duration_seconds || 0);
                }
                // default: newest
                return new Date(b.created_at || 0) - new Date(a.created_at || 0);
            });
    }, [callHistory, searchTerm, filterCategory, sortBy]);

    return (
        <div className="call-history-page animate-fade-in">
            {/* Header */}
            <div
                style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    flexWrap: "wrap",
                    gap: "1rem",
                    marginBottom: "1.5rem",
                }}
            >
                <div>
                    <h2 style={{ fontSize: "1.5rem", fontWeight: 800 }}>Call Security Logs</h2>
                    <p style={{ color: "var(--text-dim)", fontSize: "0.875rem" }}>
                        Historical record of all analyzed calls and AI deepfake detection verdicts
                    </p>
                </div>

                <div style={{ display: "flex", gap: "0.75rem" }}>
                    <Button
                        variant="secondary"
                        size="medium"
                        icon={RefreshCw}
                        loading={isRefreshing}
                        onClick={handleRefresh}
                    >
                        Sync Logs
                    </Button>
                </div>
            </div>

            {/* Controls Bar: Search & Filters */}
            <Card className="app-card-padding-small" style={{ marginBottom: "1.5rem" }}>
                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        flexWrap: "wrap",
                        gap: "1rem",
                    }}
                >
                    {/* Search input */}
                    <div style={{ position: "relative", minWidth: "260px", flex: 1 }}>
                        <Search
                            size={16}
                            style={{
                                position: "absolute",
                                left: "10px",
                                top: "50%",
                                transform: "translateY(-50%)",
                                color: "var(--text-dim)",
                            }}
                        />
                        <input
                            className="form-input"
                            style={{ paddingLeft: "2rem" }}
                            type="text"
                            placeholder="Search caller ID, phone number, or verdict..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>

                    {/* Filter buttons */}
                    <div style={{ display: "flex", gap: "0.375rem", flexWrap: "wrap" }}>
                        <Button
                            variant={filterCategory === "all" ? "primary" : "secondary"}
                            size="small"
                            onClick={() => setFilterCategory("all")}
                        >
                            All ({callHistory.length})
                        </Button>
                        <Button
                            variant={filterCategory === "ai" ? "primary" : "secondary"}
                            size="small"
                            onClick={() => setFilterCategory("ai")}
                        >
                            AI Detected ({callHistory.filter((c) => (c.max_ai_probability || 0) >= 0.5).length})
                        </Button>
                        <Button
                            variant={filterCategory === "human" ? "primary" : "secondary"}
                            size="small"
                            onClick={() => setFilterCategory("human")}
                        >
                            Verified Human ({callHistory.filter((c) => (c.max_ai_probability || 0) < 0.5 && c.chunks_analyzed > 0).length})
                        </Button>
                        <Button
                            variant={filterCategory === "high_risk" ? "danger" : "secondary"}
                            size="small"
                            onClick={() => setFilterCategory("high_risk")}
                        >
                            High Risk ({callHistory.filter((c) => c.risk_level === "HIGH").length})
                        </Button>
                    </div>

                    {/* Sort selector */}
                    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                        <span style={{ fontSize: "0.75rem", color: "var(--text-dim)", fontWeight: 600 }}>SORT:</span>
                        <select
                            className="form-select"
                            style={{ width: "auto", padding: "0.375rem 0.75rem", fontSize: "0.8125rem" }}
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                        >
                            <option value="newest">Newest First</option>
                            <option value="ai_score">Highest AI Score</option>
                            <option value="duration">Longest Duration</option>
                        </select>
                    </div>
                </div>
            </Card>

            {/* Main Table */}
            {filteredCalls.length === 0 ? (
                <EmptyState
                    icon={searchTerm ? "search" : "history"}
                    title={searchTerm ? "No matching call logs" : "No call history recorded"}
                    description={
                        searchTerm
                            ? "Try adjusting your search query or active filters."
                            : "Protected calls will automatically record telemetry and deepfake verdicts here."
                    }
                    action={
                        <Button
                            variant="primary"
                            size="small"
                            onClick={onNavigateToCall}
                        >
                            Start A Protected Call
                        </Button>
                    }
                />
            ) : (
                <div className="data-table-container">
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>Session / Caller</th>
                                <th>Timestamp</th>
                                <th>Duration</th>
                                <th>Audio Chunks</th>
                                <th>AI Probability</th>
                                <th>Risk Level</th>
                                <th>Verdict</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredCalls.map((call) => {
                                const maxAi = call.max_ai_probability || call.latest_ai_probability || 0;
                                const aiPct = maxAi * 100;
                                const isAi = aiPct >= 50;

                                return (
                                    <tr key={call.call_id}>
                                        <td>
                                            <div style={{ display: "flex", alignItems: "center", gap: "0.625rem" }}>
                                                <div
                                                    style={{
                                                        width: "34px",
                                                        height: "34px",
                                                        borderRadius: "var(--radius-full)",
                                                        backgroundColor: isAi ? "var(--danger-50)" : "var(--primary-50)",
                                                        color: isAi ? "var(--danger-600)" : "var(--primary-600)",
                                                        display: "flex",
                                                        alignItems: "center",
                                                        justifyContent: "center",
                                                        fontWeight: 700,
                                                        fontSize: "0.8125rem",
                                                    }}
                                                >
                                                    {call.caller_id ? call.caller_id.charAt(0).toUpperCase() : "C"}
                                                </div>
                                                <div>
                                                    <strong style={{ display: "block" }}>{call.caller_id}</strong>
                                                    <code style={{ fontSize: "0.6875rem", color: "var(--text-dim)" }}>
                                                        {call.call_id.slice(0, 13)}...
                                                    </code>
                                                </div>
                                            </div>
                                        </td>
                                        <td>
                                            <div>{formatDate(call.created_at)}</div>
                                            <div style={{ fontSize: "0.75rem", color: "var(--text-dim)" }}>
                                                {formatTimestamp(call.created_at)}
                                            </div>
                                        </td>
                                        <td>
                                            <span style={{ display: "inline-flex", alignItems: "center", gap: "0.25rem" }}>
                                                <Clock size={13} color="var(--text-light)" />
                                                {formatDuration(call.duration_seconds)}
                                            </span>
                                        </td>
                                        <td>{call.chunks_analyzed}</td>
                                        <td>
                                            <div style={{ minWidth: "90px" }}>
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
                                                <div className="detection-score-bar" style={{ height: "5px", marginTop: "4px" }}>
                                                    <div className="detection-human-bar" style={{ width: `${100 - aiPct}%` }} />
                                                    <div className="detection-ai-bar" style={{ width: `${aiPct}%` }} />
                                                </div>
                                            </div>
                                        </td>
                                        <td>
                                            <StatusBadge status={call.risk_level || "LOW"} size="small" />
                                        </td>
                                        <td style={{ fontSize: "0.8125rem", color: "var(--text-muted)", maxWidth: "160px" }}>
                                            {call.verdict}
                                        </td>
                                        <td>
                                            <Button
                                                variant="secondary"
                                                size="small"
                                                onClick={() => setSelectedCall(call)}
                                            >
                                                Inspection
                                            </Button>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            )}

            {/* Inspection Modal */}
            <Modal
                isOpen={selectedCall !== null}
                onClose={() => setSelectedCall(null)}
                title="Call Security Inspection Report"
                description={selectedCall ? `Call ID: ${selectedCall.call_id}` : ""}
                size="large"
                icon={ShieldCheck}
            >
                {selectedCall && (
                    <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                            <div style={{ padding: "0.875rem", backgroundColor: "var(--bg-card-subtle)", borderRadius: "var(--radius-md)" }}>
                                <span style={{ fontSize: "0.75rem", color: "var(--text-dim)" }}>Caller</span>
                                <strong style={{ fontSize: "1.125rem", display: "block" }}>{selectedCall.caller_id}</strong>
                            </div>
                            <div style={{ padding: "0.875rem", backgroundColor: "var(--bg-card-subtle)", borderRadius: "var(--radius-md)" }}>
                                <span style={{ fontSize: "0.75rem", color: "var(--text-dim)" }}>Recorded Timestamp</span>
                                <strong style={{ fontSize: "0.9375rem", display: "block" }}>
                                    {formatDate(selectedCall.created_at)} at {formatTimestamp(selectedCall.created_at)}
                                </strong>
                            </div>
                        </div>

                        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1rem" }}>
                            <div style={{ padding: "0.875rem", backgroundColor: "var(--bg-card-subtle)", borderRadius: "var(--radius-md)" }}>
                                <span style={{ fontSize: "0.75rem", color: "var(--text-dim)" }}>Duration</span>
                                <strong style={{ display: "block" }}>{formatDuration(selectedCall.duration_seconds)}</strong>
                            </div>
                            <div style={{ padding: "0.875rem", backgroundColor: "var(--bg-card-subtle)", borderRadius: "var(--radius-md)" }}>
                                <span style={{ fontSize: "0.75rem", color: "var(--text-dim)" }}>Chunks Analyzed</span>
                                <strong style={{ display: "block" }}>{selectedCall.chunks_analyzed}</strong>
                            </div>
                            <div style={{ padding: "0.875rem", backgroundColor: "var(--bg-card-subtle)", borderRadius: "var(--radius-md)" }}>
                                <span style={{ fontSize: "0.75rem", color: "var(--text-dim)" }}>Risk Classification</span>
                                <StatusBadge status={selectedCall.risk_level || "LOW"} size="small" />
                            </div>
                        </div>

                        <div style={{ padding: "1.25rem", backgroundColor: "var(--bg-card-subtle)", borderRadius: "var(--radius-md)" }}>
                            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.5rem" }}>
                                <span style={{ fontWeight: 600 }}>AI Deepfake Probability:</span>
                                <strong style={{ fontSize: "1.125rem", color: (selectedCall.max_ai_probability || 0) >= 0.5 ? "var(--danger-600)" : "var(--success-600)" }}>
                                    {((selectedCall.max_ai_probability || 0) * 100).toFixed(1)}%
                                </strong>
                            </div>
                            <div className="detection-score-bar" style={{ height: "10px" }}>
                                <div className="detection-human-bar" style={{ width: `${100 - (selectedCall.max_ai_probability || 0) * 100}%` }} />
                                <div className="detection-ai-bar" style={{ width: `${(selectedCall.max_ai_probability || 0) * 100}%` }} />
                            </div>
                            <div style={{ display: "flex", justifyContent: "space-between", marginTop: "0.75rem", fontSize: "0.8125rem" }}>
                                <span>Human: <strong>{(100 - (selectedCall.max_ai_probability || 0) * 100).toFixed(1)}%</strong></span>
                                <span>Verdict: <strong>{selectedCall.verdict}</strong></span>
                            </div>
                        </div>
                    </div>
                )}
            </Modal>
        </div>
    );
}

export default CallHistory;

import React from "react";
import { Activity, ShieldCheck, AlertTriangle, ShieldAlert } from "lucide-react";

function AnalysisGraph({ history = [], maxAi = 0 }) {
    // If empty history, show subtle placeholder graph
    const dataPoints = history.length > 0 ? history : [0.05, 0.08, 0.04, 0.12, 0.09];

    return (
        <div className="analysis-graph-card app-card app-card-padding-medium">
            <div className="app-card-header">
                <div className="app-card-heading">
                    <div className="app-card-icon">
                        <Activity size={18} />
                    </div>
                    <div className="app-card-title-group">
                        <h3>Detection Timeline</h3>
                        <p>Rolling AI confidence across analyzed audio chunks</p>
                    </div>
                </div>
                <span className="detection-score-live">MONITORING</span>
            </div>

            <div className="analysis-timeline-container" style={{ marginTop: "1rem" }}>
                <div
                    style={{
                        display: "flex",
                        alignItems: "flex-end",
                        gap: "8px",
                        height: "110px",
                        padding: "0.75rem 0.5rem 0.25rem",
                        backgroundColor: "var(--bg-card-subtle)",
                        borderRadius: "var(--radius-md)",
                    }}
                >
                    {dataPoints.map((val, idx) => {
                        const pct = Math.min(100, Math.max(8, val * 100));
                        const isHigh = pct >= 70;
                        const isMed = pct >= 40 && pct < 70;
                        const bg = isHigh
                            ? "var(--danger-500)"
                            : isMed
                            ? "var(--warning-500)"
                            : "var(--success-500)";

                        return (
                            <div
                                key={idx}
                                style={{
                                    flex: 1,
                                    display: "flex",
                                    flexDirection: "column",
                                    alignItems: "center",
                                    height: "100%",
                                    justifyContent: "flex-end",
                                }}
                            >
                                <span style={{ fontSize: "0.625rem", color: "var(--text-dim)", marginBottom: "4px" }}>
                                    {Math.round(pct)}%
                                </span>
                                <div
                                    style={{
                                        width: "100%",
                                        height: `${pct}%`,
                                        backgroundColor: bg,
                                        borderRadius: "var(--radius-sm)",
                                        transition: "height 0.3s ease",
                                    }}
                                    title={`Chunk ${idx + 1}: ${pct.toFixed(1)}% AI`}
                                />
                                <span style={{ fontSize: "0.625rem", color: "var(--text-light)", marginTop: "4px" }}>
                                    #{idx + 1}
                                </span>
                            </div>
                        );
                    })}
                </div>

                <div
                    style={{
                        display: "flex",
                        justifyContent: "space-between",
                        marginTop: "0.75rem",
                        fontSize: "0.75rem",
                        color: "var(--text-dim)",
                    }}
                >
                    <span>Peak AI Confidence: <strong style={{ color: maxAi >= 0.7 ? "var(--danger-600)" : "var(--text-main)" }}>{(maxAi * 100).toFixed(1)}%</strong></span>
                    <span>Chunks Analyzed: <strong>{history.length}</strong></span>
                </div>
            </div>
        </div>
    );
}

export default AnalysisGraph;

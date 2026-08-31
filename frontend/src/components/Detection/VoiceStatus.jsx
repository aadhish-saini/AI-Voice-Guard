import React from "react";
import StatusBadge from "../ui/StatusBadge";

function VoiceStatus({ status = "active", aiProbability = 0, riskLevel = "LOW" }) {
    return (
        <div style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
            <StatusBadge status={riskLevel} />
            <span style={{ fontSize: "0.8125rem", color: "var(--text-dim)", fontWeight: 500 }}>
                {status === "active" ? "Protected Live Stream" : "Stream Idle"}
            </span>
        </div>
    );
}

export default VoiceStatus;

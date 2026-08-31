import React from "react";

function RiskMeter({ riskLevel = "LOW", probability = 0 }) {
    const pct = Math.min(100, Math.max(0, probability <= 1 ? probability * 100 : probability));

    return (
        <div className="risk-meter">
            <div className="risk-meter-track">
                <div
                    className="risk-meter-fill"
                    style={{
                        width: `${pct}%`,
                        backgroundColor:
                            riskLevel === "HIGH"
                                ? "var(--danger-500)"
                                : riskLevel === "MEDIUM"
                                ? "var(--warning-500)"
                                : "var(--success-500)",
                    }}
                />
            </div>
            <div className="risk-meter-labels">
                <span>Genuine Human</span>
                <span>Deepfake AI</span>
            </div>
        </div>
    );
}

export default RiskMeter;

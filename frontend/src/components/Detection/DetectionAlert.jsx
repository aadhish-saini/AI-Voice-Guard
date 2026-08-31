import React from "react";
import { AlertCircle, CheckCircle2, ShieldAlert } from "lucide-react";

function DetectionAlert({ riskLevel = "LOW", message, verdict }) {
    const isHigh = riskLevel === "HIGH";
    const isMed = riskLevel === "MEDIUM";

    const Icon = isHigh ? ShieldAlert : isMed ? AlertCircle : CheckCircle2;
    const variantClass = isHigh ? "toast-error" : isMed ? "toast-warning" : "toast-success";

    return (
        <div className={`toast ${variantClass}`} style={{ width: "100%", maxWidth: "100%", margin: "0.5rem 0" }}>
            <div className="toast-icon">
                <Icon size={20} />
            </div>
            <div className="toast-content">
                <strong className="toast-title">{verdict || (isHigh ? "AI Voice Alert" : "Voice Verified")}</strong>
                <span className="toast-message">{message || (isHigh ? "Suspicious synthetic voice characteristics detected." : "No deepfake voice detected.")}</span>
            </div>
        </div>
    );
}

export default DetectionAlert;

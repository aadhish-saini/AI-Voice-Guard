import {
    AlertCircle,
    CheckCircle2,
    LoaderCircle,
    Mic,
    Radio,
    ShieldCheck,
} from "lucide-react";


const STATUS_CONFIG = {
    idle: {
        label: "Ready to analyze",
        description:
            "Start a call to begin real-time voice analysis.",
        icon: ShieldCheck,
        className: "idle",
    },

    connecting: {
        label: "Connecting",
        description:
            "Establishing the real-time audio analysis connection.",
        icon: LoaderCircle,
        className: "connecting",
    },

    listening: {
        label: "Listening",
        description:
            "Receiving live voice audio from the active call.",
        icon: Mic,
        className: "listening",
    },

    analyzing: {
        label: "Analyzing voice",
        description:
            "The AI detection engine is analyzing the live audio.",
        icon: Radio,
        className: "analyzing",
    },

    warning: {
        label: "Potential AI voice detected",
        description:
            "The latest analysis indicates suspicious synthetic voice characteristics.",
        icon: AlertCircle,
        className: "warning",
    },

    error: {
        label: "Analysis unavailable",
        description:
            "The voice analysis engine encountered an error.",
        icon: AlertCircle,
        className: "error",
    },

    ended: {
        label: "Analysis completed",
        description:
            "Real-time voice analysis has ended for this call.",
        icon: CheckCircle2,
        className: "ended",
    },
};


function AnalysisStatus({
    status = "idle",
    aiProbability = 0,
}) {
    const normalizedStatus =
        String(status).toLowerCase();

    let config =
        STATUS_CONFIG[normalizedStatus] ||
        STATUS_CONFIG.idle;


    /*
     * Automatically display the warning state
     * when the AI probability becomes high,
     * unless the backend has explicitly reported
     * an error or an ended analysis.
     */

    const probability =
        Number(aiProbability) || 0;

    const normalizedProbability =
        probability <= 1
            ? probability * 100
            : probability;


    if (
        normalizedProbability >= 70 &&
        normalizedStatus !== "error" &&
        normalizedStatus !== "ended"
    ) {
        config =
            STATUS_CONFIG.warning;
    }


    const Icon = config.icon;


    return (
        <div
            className={
                `analysis-status ${config.className}`
            }
        >

            <div className="analysis-status-icon">

                <Icon
                    size={20}
                    className={
                        config.className ===
                            "connecting" ||
                        config.className ===
                            "analyzing"
                            ? "status-icon-spin"
                            : ""
                    }
                />

            </div>


            <div className="analysis-status-content">

                <div className="analysis-status-title">

                    <strong>
                        {config.label}
                    </strong>

                    {(
                        config.className ===
                            "listening" ||
                        config.className ===
                            "analyzing"
                    ) && (
                        <span className="analysis-live-badge">
                            LIVE
                        </span>
                    )}

                </div>


                <p>
                    {config.description}
                </p>

            </div>


            <div className="analysis-status-indicator">
                <span />
            </div>

        </div>
    );
}


export default AnalysisStatus;
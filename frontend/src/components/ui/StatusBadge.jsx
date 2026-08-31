import {
    AlertTriangle,
    CheckCircle2,
    Clock3,
    LoaderCircle,
    Phone,
    ShieldAlert,
    Wifi,
    WifiOff,
    XCircle,
} from "lucide-react";


const STATUS_CONFIG = {
    ACTIVE: {
        label: "Active",
        icon: Phone,
        className: "active",
    },

    CONNECTED: {
        label: "Connected",
        icon: Wifi,
        className: "connected",
    },

    CONNECTING: {
        label: "Connecting",
        icon: LoaderCircle,
        className: "connecting",
    },

    ANALYZING: {
        label: "Analyzing",
        icon: LoaderCircle,
        className: "analyzing",
    },

    COMPLETED: {
        label: "Completed",
        icon: CheckCircle2,
        className: "completed",
    },

    ENDED: {
        label: "Ended",
        icon: CheckCircle2,
        className: "ended",
    },

    LOW: {
        label: "Low Risk",
        icon: CheckCircle2,
        className: "low",
    },

    MEDIUM: {
        label: "Medium Risk",
        icon: AlertTriangle,
        className: "medium",
    },

    HIGH: {
        label: "High Risk",
        icon: ShieldAlert,
        className: "high",
    },

    WARNING: {
        label: "Warning",
        icon: AlertTriangle,
        className: "warning",
    },

    FAILED: {
        label: "Failed",
        icon: XCircle,
        className: "failed",
    },

    ERROR: {
        label: "Error",
        icon: XCircle,
        className: "error",
    },

    OFFLINE: {
        label: "Offline",
        icon: WifiOff,
        className: "offline",
    },

    PENDING: {
        label: "Pending",
        icon: Clock3,
        className: "pending",
    },
};


function StatusBadge({
    status = "PENDING",
    label,
    showIcon = true,
    size = "medium",
    pulse = false,
}) {
    const normalizedStatus =
        String(status).toUpperCase();

    const config =
        STATUS_CONFIG[normalizedStatus] ||
        STATUS_CONFIG.PENDING;

    const Icon = config.icon;

    const displayLabel =
        label || config.label;


    return (
        <span
            className={
                `status-badge status-badge-${config.className} status-badge-${size} ${
                    pulse
                        ? "status-badge-pulse"
                        : ""
                }`
            }
        >

            {showIcon && (
                <Icon
                    size={
                        size === "small"
                            ? 13
                            : 15
                    }
                    className={
                        config.className ===
                            "connecting" ||
                        config.className ===
                            "analyzing"
                            ? "status-badge-spinner"
                            : ""
                    }
                />
            )}

            <span>
                {displayLabel}
            </span>

        </span>
    );
}


export default StatusBadge; 
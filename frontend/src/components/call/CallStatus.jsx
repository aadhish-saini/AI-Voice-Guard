import {
    AlertTriangle,
    CheckCircle2,
    LoaderCircle,
    Phone,
    PhoneCall,
    ShieldCheck,
    XCircle,
} from "lucide-react";


const STATUS_CONFIG = {
    connecting: {
        label: "Connecting",
        description: "Establishing a protected connection...",
        icon: LoaderCircle,
        variant: "connecting",
    },

    ringing: {
        label: "Ringing",
        description: "Waiting for the call to be answered...",
        icon: Phone,
        variant: "ringing",
    },

    active: {
        label: "Call Active",
        description: "Protected call is currently active.",
        icon: PhoneCall,
        variant: "active",
    },

    analyzing: {
        label: "Analyzing Voice",
        description: "AI voice detection is running in real time.",
        icon: ShieldCheck,
        variant: "analyzing",
    },

    warning: {
        label: "Suspicious Voice",
        description: "The voice analysis indicates potential AI generation.",
        icon: AlertTriangle,
        variant: "warning",
    },

    ended: {
        label: "Call Ended",
        description: "The protected call has ended.",
        icon: CheckCircle2,
        variant: "ended",
    },

    failed: {
        label: "Connection Failed",
        description: "The call or analysis connection could not be established.",
        icon: XCircle,
        variant: "failed",
    },
};


function CallStatus({
    status = "connecting",
    compact = false,
}) {
    const config =
        STATUS_CONFIG[status] ||
        STATUS_CONFIG.connecting;

    const Icon = config.icon;


    return (
        <div
            className={
                `call-status call-status-${config.variant} ${
                    compact
                        ? "call-status-compact"
                        : ""
                }`
            }
        >

            <div className="call-status-icon">
                <Icon
                    size={compact ? 17 : 21}
                    className={
                        status === "connecting" ||
                        status === "analyzing"
                            ? "call-status-spinner"
                            : ""
                    }
                />
            </div>


            <div className="call-status-content">

                <strong>
                    {config.label}
                </strong>

                {!compact && (
                    <span>
                        {config.description}
                    </span>
                )}

            </div>


            {status === "active" ||
            status === "analyzing" ? (
                <span className="call-status-live-dot" />
            ) : null}

        </div>
    );
}


export default CallStatus;
import {
    CheckCircle2,
    Phone,
    ShieldCheck,
} from "lucide-react";


function CallerCard({
    callerName = "Unknown Caller",
    callerNumber = "Unknown number",
    status = "ACTIVE",
    verified = false,
}) {
    const normalizedStatus =
        String(status).toUpperCase();


    const getStatusLabel = () => {
        switch (normalizedStatus) {
            case "INCOMING":
                return "Incoming call";

            case "CONNECTING":
                return "Connecting...";

            case "ACTIVE":
                return "Call in progress";

            case "ENDED":
                return "Call ended";

            case "FAILED":
                return "Call failed";

            default:
                return "Call status unavailable";
        }
    };


    return (
        <div className="caller-card">

            <div className="caller-card-main">

                <div className="caller-avatar-wrapper">

                    <div className="caller-avatar">
                        <span>
                            {callerName
                                .charAt(0)
                                .toUpperCase()}
                        </span>
                    </div>

                    {normalizedStatus ===
                        "ACTIVE" && (
                        <span className="caller-active-dot" />
                    )}

                </div>


                <div className="caller-information">

                    <div className="caller-name-row">

                        <h2>
                            {callerName}
                        </h2>

                        {verified && (
                            <span
                                className="caller-verified"
                                title="Verified caller"
                            >
                                <CheckCircle2
                                    size={17}
                                />
                            </span>
                        )}

                    </div>


                    <div className="caller-number">
                        <Phone size={14} />

                        <span>
                            {callerNumber}
                        </span>
                    </div>


                    <div className="caller-status">
                        <span className="caller-status-dot" />

                        <span>
                            {getStatusLabel()}
                        </span>
                    </div>

                </div>

            </div>


            <div className="caller-security">

                <div className="security-icon">
                    <ShieldCheck size={18} />
                </div>

                <div className="security-content">

                    <span>
                        Voice protection
                    </span>

                    <strong>
                        Real-time analysis active
                    </strong>

                </div>

            </div>

        </div>
    );
}


export default CallerCard;
import {
    AlertTriangle,
    PhoneOff,
    ShieldAlert,
    X,
} from "lucide-react";


function WarningPanel({
    visible = false,
    aiProbability = 0,
    verdict = "NO ANALYSIS YET",
    onDismiss,
    onEndCall,
}) {
    if (!visible) {
        return null;
    }


    const probability = Math.min(
        100,
        Math.max(
            0,
            Number(aiProbability) || 0
        )
    );


    return (
        <div
            className="warning-panel"
            role="alert"
        >

            <div className="warning-panel-icon">
                <ShieldAlert size={25} />
            </div>


            <div className="warning-panel-content">

                <div className="warning-panel-heading">

                    <AlertTriangle size={17} />

                    <span>
                        SECURITY WARNING
                    </span>

                </div>


                <h3>
                    Potential AI-generated voice detected
                </h3>


                <p>
                    The voice analysis engine has detected
                    characteristics associated with synthetic
                    or cloned speech.
                </p>


                <div className="warning-panel-details">

                    <div>
                        <span>
                            AI probability
                        </span>

                        <strong>
                            {probability.toFixed(1)}%
                        </strong>
                    </div>


                    <div>
                        <span>
                            Detection result
                        </span>

                        <strong>
                            {verdict}
                        </strong>
                    </div>

                </div>


                <div className="warning-panel-actions">

                    {onEndCall && (
                        <button
                            type="button"
                            className="warning-end-call"
                            onClick={onEndCall}
                        >
                            <PhoneOff size={17} />

                            <span>
                                End call
                            </span>
                        </button>
                    )}


                    {onDismiss && (
                        <button
                            type="button"
                            className="warning-dismiss"
                            onClick={onDismiss}
                        >
                            <span>
                                Dismiss
                            </span>

                            <X size={16} />
                        </button>
                    )}

                </div>

            </div>


            {onDismiss && (
                <button
                    type="button"
                    className="warning-close-button"
                    onClick={onDismiss}
                    aria-label="Dismiss warning"
                >
                    <X size={18} />
                </button>
            )}

        </div>
    );
}


export default WarningPanel;
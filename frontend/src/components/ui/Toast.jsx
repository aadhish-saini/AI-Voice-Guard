import {
    AlertCircle,
    CheckCircle2,
    Info,
    X,
} from "lucide-react";


const TOAST_CONFIG = {
    success: {
        icon: CheckCircle2,
        className: "success",
    },

    error: {
        icon: AlertCircle,
        className: "error",
    },

    warning: {
        icon: AlertCircle,
        className: "warning",
    },

    info: {
        icon: Info,
        className: "info",
    },
};


function Toast({
    message,
    type = "info",
    title,
    visible = true,
    onClose,
    duration,
}) {
    if (!visible || !message) {
        return null;
    }


    const config =
        TOAST_CONFIG[type] ||
        TOAST_CONFIG.info;

    const Icon = config.icon;


    return (
        <div
            className={
                `toast toast-${config.className}`
            }
            role="status"
        >

            <div className="toast-icon">
                <Icon size={19} />
            </div>


            <div className="toast-content">

                {title && (
                    <strong className="toast-title">
                        {title}
                    </strong>
                )}

                <span className="toast-message">
                    {message}
                </span>

                {duration > 0 && (
                    <div
                        className="toast-progress"
                        style={{
                            animationDuration:
                                `${duration}ms`,
                        }}
                    />
                )}

            </div>


            {onClose && (
                <button
                    type="button"
                    className="toast-close"
                    onClick={onClose}
                    aria-label="Close notification"
                >
                    <X size={16} />
                </button>
            )}

        </div>
    );
}


export default Toast;
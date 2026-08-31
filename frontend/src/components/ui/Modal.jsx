import {
    AlertTriangle,
    CheckCircle2,
    Info,
    X,
} from "lucide-react";


const ICONS = {
    warning: AlertTriangle,
    success: CheckCircle2,
    info: Info,
};


function Modal({
    isOpen = false,
    onClose,
    title,
    description,
    children,
    icon = null,
    size = "medium",
    closeOnOverlay = true,
    showCloseButton = true,
    footer = null,
}) {
    if (!isOpen) {
        return null;
    }


    const Icon =
        typeof icon === "string"
            ? ICONS[icon]
            : icon;


    const handleOverlayClick = (event) => {
        if (
            closeOnOverlay &&
            event.target === event.currentTarget
        ) {
            onClose?.();
        }
    };


    return (
        <div
            className="modal-overlay"
            onMouseDown={handleOverlayClick}
            role="presentation"
        >

            <div
                className={`modal modal-${size}`}
                role="dialog"
                aria-modal="true"
                aria-labelledby={
                    title
                        ? "modal-title"
                        : undefined
                }
            >

                <div className="modal-header">

                    <div className="modal-heading">

                        {Icon && (
                            <div className="modal-icon">
                                <Icon size={21} />
                            </div>
                        )}

                        <div>

                            {title && (
                                <h2 id="modal-title">
                                    {title}
                                </h2>
                            )}

                            {description && (
                                <p>
                                    {description}
                                </p>
                            )}

                        </div>

                    </div>


                    {showCloseButton && (
                        <button
                            type="button"
                            className="modal-close-button"
                            onClick={onClose}
                            aria-label="Close dialog"
                        >
                            <X size={19} />
                        </button>
                    )}

                </div>


                <div className="modal-body">
                    {children}
                </div>


                {footer && (
                    <div className="modal-footer">
                        {footer}
                    </div>
                )}

            </div>

        </div>
    );
}


export default Modal;
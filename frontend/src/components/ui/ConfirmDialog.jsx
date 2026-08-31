import { AlertTriangle } from "lucide-react";
import Button from "./Button";


function ConfirmDialog({
    isOpen = false,
    title = "Are you sure?",
    description = "This action cannot be undone.",
    confirmText = "Confirm",
    cancelText = "Cancel",
    onConfirm,
    onCancel,
    loading = false,
    variant = "danger",
}) {
    if (!isOpen) {
        return null;
    }


    return (
        <div
            className="confirm-dialog-overlay"
            onMouseDown={(event) => {
                if (
                    event.target ===
                    event.currentTarget
                ) {
                    onCancel?.();
                }
            }}
        >

            <div
                className="confirm-dialog"
                role="alertdialog"
                aria-modal="true"
                aria-labelledby="confirm-dialog-title"
            >

                <div className="confirm-dialog-icon">
                    <AlertTriangle size={24} />
                </div>


                <div className="confirm-dialog-content">

                    <h2 id="confirm-dialog-title">
                        {title}
                    </h2>

                    <p>
                        {description}
                    </p>

                </div>


                <div className="confirm-dialog-actions">

                    <Button
                        variant="secondary"
                        onClick={onCancel}
                        disabled={loading}
                    >
                        {cancelText}
                    </Button>


                    <Button
                        variant={variant}
                        onClick={onConfirm}
                        loading={loading}
                    >
                        {confirmText}
                    </Button>

                </div>

            </div>

        </div>
    );
}


export default ConfirmDialog;
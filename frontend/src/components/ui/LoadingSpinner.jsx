import { LoaderCircle } from "lucide-react";


function LoadingSpinner({
    size = "medium",
    label = "Loading...",
    fullScreen = false,
}) {
    const content = (
        <div
            className={
                `loading-spinner-container loading-spinner-${size}`
            }
        >
            <LoaderCircle
                className="loading-spinner-icon"
                size={
                    size === "small"
                        ? 18
                        : size === "large"
                            ? 34
                            : 24
                }
            />

            {label && (
                <span className="loading-spinner-label">
                    {label}
                </span>
            )}
        </div>
    );


    if (fullScreen) {
        return (
            <div className="loading-spinner-overlay">
                {content}
            </div>
        );
    }


    return content;
}


export default LoadingSpinner;
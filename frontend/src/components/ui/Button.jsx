import { LoaderCircle } from "lucide-react";


function Button({
    children,
    variant = "primary",
    size = "medium",
    icon: Icon = null,
    iconPosition = "left",
    loading = false,
    disabled = false,
    fullWidth = false,
    type = "button",
    onClick,
    className = "",
    ...props
}) {
    const isDisabled =
        disabled || loading;


    return (
        <button
            type={type}
            className={
                `app-button app-button-${variant} app-button-${size} ${
                    fullWidth
                        ? "app-button-full"
                        : ""
                } ${className}`.trim()
            }
            disabled={isDisabled}
            onClick={onClick}
            {...props}
        >

            {loading ? (
                <LoaderCircle
                    size={
                        size === "small"
                            ? 15
                            : size === "large"
                                ? 20
                                : 17
                    }
                    className="button-loading-icon"
                />
            ) : (
                Icon &&
                iconPosition === "left" && (
                    <Icon
                        size={
                            size === "small"
                                ? 15
                                : size === "large"
                                    ? 20
                                    : 17
                        }
                    />
                )
            )}


            <span>
                {loading
                    ? "Please wait..."
                    : children}
            </span>


            {!loading &&
                Icon &&
                iconPosition === "right" && (
                    <Icon
                        size={
                            size === "small"
                                ? 15
                                : size === "large"
                                    ? 20
                                    : 17
                        }
                    />
                )}

        </button>
    );
}


export default Button;
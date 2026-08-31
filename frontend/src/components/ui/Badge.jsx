function Badge({
    children,
    variant = "default",
    size = "medium",
    dot = false,
    pulse = false,
    className = "",
}) {
    return (
        <span
            className={
                `app-badge app-badge-${variant} app-badge-${size} ${
                    pulse
                        ? "app-badge-pulse"
                        : ""
                } ${className}`.trim()
            }
        >

            {dot && (
                <span className="app-badge-dot" />
            )}

            <span>
                {children}
            </span>

        </span>
    );
}


export default Badge;
function Tooltip({
    children,
    content,
    position = "top",
    disabled = false,
}) {
    if (disabled || !content) {
        return children;
    }

    return (
        <span
            className={`tooltip-wrapper tooltip-${position}`}
        >
            {children}

            <span
                className="tooltip-content"
                role="tooltip"
            >
                {content}
            </span>
        </span>
    );
}


export default Tooltip;
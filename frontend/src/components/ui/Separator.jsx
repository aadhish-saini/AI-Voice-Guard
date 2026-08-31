function Separator({
    orientation = "horizontal",
    spacing = "medium",
    label,
}) {
    return (
        <div
            className={
                `ui-separator ui-separator-${orientation} ui-separator-spacing-${spacing}`
            }
            role="separator"
            aria-orientation={orientation}
        >
            {label && (
                <span className="ui-separator-label">
                    {label}
                </span>
            )}
        </div>
    );
}


export default Separator;
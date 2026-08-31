function Divider({
    orientation = "horizontal",
    spacing = "medium",
    label,
}) {
    if (label) {
        return (
            <div
                className={
                    `divider divider-${orientation} divider-spacing-${spacing}`
                }
            >
                <span className="divider-line" />

                <span className="divider-label">
                    {label}
                </span>

                <span className="divider-line" />
            </div>
        );
    }


    return (
        <div
            className={
                `divider divider-${orientation} divider-spacing-${spacing}`
            }
            role="separator"
            aria-orientation={orientation}
        />
    );
}


export default Divider;
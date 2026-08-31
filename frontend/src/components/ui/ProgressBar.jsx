function ProgressBar({
    value = 0,
    max = 100,
    label,
    showValue = true,
    size = "medium",
    variant = "default",
    animated = true,
}) {
    const numericValue = Number(value);
    const numericMax = Number(max);

    const safeValue = Number.isFinite(numericValue)
        ? numericValue
        : 0;

    const safeMax =
        Number.isFinite(numericMax) && numericMax > 0
            ? numericMax
            : 100;

    const percentage = Math.min(
        100,
        Math.max(
            0,
            (safeValue / safeMax) * 100
        )
    );

    return (
        <div className="progress-bar-wrapper">

            {(label || showValue) && (
                <div className="progress-bar-header">

                    {label && (
                        <span className="progress-bar-label">
                            {label}
                        </span>
                    )}

                    {showValue && (
                        <span className="progress-bar-value">
                            {percentage.toFixed(1)}%
                        </span>
                    )}

                </div>
            )}

            <div
                className={
                    `progress-bar progress-bar-${size} progress-bar-${variant} ${
                        animated
                            ? "progress-bar-animated"
                            : ""
                    }`
                }
                role="progressbar"
                aria-valuenow={safeValue}
                aria-valuemin="0"
                aria-valuemax={safeMax}
            >

                <div
                    className="progress-bar-fill"
                    style={{
                        width: `${percentage}%`,
                    }}
                />

            </div>

        </div>
    );
}


export default ProgressBar;
function SectionHeader({
    title,
    description,
    eyebrow,
    action = null,
    align = "between",
}) {
    return (
        <div
            className={`section-header section-header-${align}`}
        >
            <div className="section-header-content">

                {eyebrow && (
                    <span className="section-header-eyebrow">
                        {eyebrow}
                    </span>
                )}

                {title && (
                    <h2 className="section-header-title">
                        {title}
                    </h2>
                )}

                {description && (
                    <p className="section-header-description">
                        {description}
                    </p>
                )}

            </div>

            {action && (
                <div className="section-header-action">
                    {action}
                </div>
            )}
        </div>
    );
}


export default SectionHeader;
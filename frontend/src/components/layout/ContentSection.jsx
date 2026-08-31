function ContentSection({
    children,
    title,
    description,
    action = null,
    spacing = "medium",
    className = "",
}) {
    return (
        <section
            className={
                `content-section content-section-spacing-${spacing} ${className}`.trim()
            }
        >
            {(title || description || action) && (
                <div className="content-section-header">

                    <div className="content-section-heading">

                        {title && (
                            <h2 className="content-section-title">
                                {title}
                            </h2>
                        )}

                        {description && (
                            <p className="content-section-description">
                                {description}
                            </p>
                        )}

                    </div>


                    {action && (
                        <div className="content-section-action">
                            {action}
                        </div>
                    )}

                </div>
            )}


            <div className="content-section-body">
                {children}
            </div>
        </section>
    );
}


export default ContentSection;
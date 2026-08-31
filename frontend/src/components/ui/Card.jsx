function Card({
    children,
    title,
    description,
    icon: Icon = null,
    action = null,
    variant = "default",
    padding = "medium",
    className = "",
    onClick,
}) {
    return (
        <section
            className={
                `app-card app-card-${variant} app-card-padding-${padding} ${
                    onClick
                        ? "app-card-clickable"
                        : ""
                } ${className}`.trim()
            }
            onClick={onClick}
        >

            {(title || description || Icon || action) && (
                <div className="app-card-header">

                    <div className="app-card-heading">

                        {Icon && (
                            <div className="app-card-icon">
                                <Icon size={19} />
                            </div>
                        )}

                        <div className="app-card-title-group">

                            {title && (
                                <h3>
                                    {title}
                                </h3>
                            )}

                            {description && (
                                <p>
                                    {description}
                                </p>
                            )}

                        </div>

                    </div>


                    {action && (
                        <div className="app-card-action">
                            {action}
                        </div>
                    )}

                </div>
            )}


            <div className="app-card-body">
                {children}
            </div>

        </section>
    );
}


export default Card;
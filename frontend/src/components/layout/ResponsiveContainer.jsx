function ResponsiveContainer({
    children,
    direction = "row",
    gap = "medium",
    align = "stretch",
    justify = "start",
    wrap = true,
    className = "",
}) {
    return (
        <div
            className={
                `responsive-container responsive-container-${direction} responsive-container-gap-${gap} responsive-container-align-${align} responsive-container-justify-${justify} ${
                    wrap
                        ? "responsive-container-wrap"
                        : "responsive-container-nowrap"
                } ${className}`.trim()
            }
        >
            {children}
        </div>
    );
}


export default ResponsiveContainer;
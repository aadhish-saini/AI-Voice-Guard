function ResponsiveStack({
    children,
    gap = "medium",
    align = "stretch",
    className = "",
}) {
    return (
        <div
            className={
                `responsive-stack responsive-stack-gap-${gap} responsive-stack-align-${align} ${className}`.trim()
            }
        >
            {children}
        </div>
    );
}


export default ResponsiveStack;
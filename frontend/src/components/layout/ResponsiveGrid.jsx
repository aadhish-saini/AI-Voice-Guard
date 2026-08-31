function ResponsiveGrid({
    children,
    columns = 4,
    gap = "medium",
    className = "",
}) {
    return (
        <div
            className={
                `responsive-grid responsive-grid-columns-${columns} responsive-grid-gap-${gap} ${className}`.trim()
            }
        >
            {children}
        </div>
    );
}


export default ResponsiveGrid;
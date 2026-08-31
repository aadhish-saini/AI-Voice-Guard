function PageContainer({
    children,
    size = "wide",
    className = "",
}) {
    return (
        <div
            className={
                `page-container page-container-${size} ${className}`.trim()
            }
        >
            {children}
        </div>
    );
}


export default PageContainer;
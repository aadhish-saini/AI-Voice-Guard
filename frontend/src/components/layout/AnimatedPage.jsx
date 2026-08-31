function AnimatedPage({
    children,
    animation = "fade-up",
    className = "",
}) {
    return (
        <div
            className={
                `animated-page animated-page-${animation} ${className}`.trim()
            }
        >
            {children}
        </div>
    );
}


export default AnimatedPage;
function ToastContainer({
    children,
    position = "top-right",
}) {
    return (
        <div
            className={`toast-container toast-container-${position}`}
            aria-live="polite"
            aria-atomic="true"
        >
            {children}
        </div>
    );
}


export default ToastContainer;
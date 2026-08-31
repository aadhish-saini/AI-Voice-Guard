import { useEffect, useState } from "react";


function AnimatedPresence({
    children,
    show = true,
    animation = "fade",
    duration = 300,
    className = "",
}) {
    const [shouldRender, setShouldRender] =
        useState(show);

    const [isVisible, setIsVisible] =
        useState(show);


    useEffect(() => {
        if (show) {
            setShouldRender(true);

            const frame =
                requestAnimationFrame(() => {
                    setIsVisible(true);
                });

            return () => {
                cancelAnimationFrame(frame);
            };
        }


        setIsVisible(false);


        const timeout = setTimeout(() => {
            setShouldRender(false);
        }, duration);


        return () => {
            clearTimeout(timeout);
        };
    }, [show, duration]);


    if (!shouldRender) {
        return null;
    }


    return (
        <div
            className={
                `animated-presence animated-presence-${animation} ${
                    isVisible
                        ? "is-visible"
                        : "is-hidden"
                } ${className}`.trim()
            }
            style={{
                "--animation-duration": `${duration}ms`,
            }}
        >
            {children}
        </div>
    );
}


export default AnimatedPresence;
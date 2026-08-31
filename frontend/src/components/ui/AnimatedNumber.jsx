import { useEffect, useState } from "react";


function AnimatedNumber({
    value = 0,
    duration = 500,
    decimals = 0,
    prefix = "",
    suffix = "",
}) {
    const numericValue = Number(value);

    const targetValue = Number.isFinite(numericValue)
        ? numericValue
        : 0;

    const [displayValue, setDisplayValue] =
        useState(targetValue);


    useEffect(() => {
        const startValue = displayValue;
        const difference =
            targetValue - startValue;

        if (difference === 0) {
            return undefined;
        }

        const startTime = performance.now();


        const animate = (currentTime) => {
            const elapsed =
                currentTime - startTime;

            const progress = Math.min(
                elapsed / duration,
                1
            );

            /*
             * Ease-out animation.
             * Starts quickly and smoothly slows down.
             */
            const easedProgress =
                1 -
                Math.pow(
                    1 - progress,
                    3
                );

            const currentValue =
                startValue +
                difference *
                    easedProgress;

            setDisplayValue(
                currentValue
            );


            if (progress < 1) {
                requestAnimationFrame(
                    animate
                );
            }
        };


        const animationFrame =
            requestAnimationFrame(
                animate
            );


        return () => {
            cancelAnimationFrame(
                animationFrame
            );
        };
    }, [
        targetValue,
        duration,
    ]);


    return (
        <span className="animated-number">
            {prefix}
            {displayValue.toFixed(
                decimals
            )}
            {suffix}
        </span>
    );
}


export default AnimatedNumber;
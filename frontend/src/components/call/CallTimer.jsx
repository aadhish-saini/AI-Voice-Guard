import { useEffect, useState } from "react";


function formatDuration(totalSeconds) {
    const seconds = Math.max(
        0,
        Math.floor(totalSeconds)
    );

    const hours = Math.floor(
        seconds / 3600
    );

    const minutes = Math.floor(
        (seconds % 3600) / 60
    );

    const remainingSeconds =
        seconds % 60;


    if (hours > 0) {
        return [
            String(hours).padStart(2, "0"),
            String(minutes).padStart(2, "0"),
            String(remainingSeconds).padStart(
                2,
                "0"
            ),
        ].join(":");
    }


    return [
        String(minutes).padStart(2, "0"),
        String(remainingSeconds).padStart(
            2,
            "0"
        ),
    ].join(":");
}


function CallTimer({
    active = true,
    initialSeconds = 0,
}) {
    const [
        elapsedSeconds,
        setElapsedSeconds,
    ] = useState(
        Math.max(
            0,
            Number(initialSeconds) || 0
        )
    );


    useEffect(() => {
        if (!active) {
            return undefined;
        }


        const interval = setInterval(() => {
            setElapsedSeconds(
                (current) =>
                    current + 1
            );
        }, 1000);


        return () => {
            clearInterval(interval);
        };
    }, [active]);


    return (
        <time
            className="call-timer"
            dateTime={`PT${elapsedSeconds}S`}
            aria-label={`Call duration ${formatDuration(
                elapsedSeconds
            )}`}
        >
            {formatDuration(
                elapsedSeconds
            )}
        </time>
    );
}


export default CallTimer;
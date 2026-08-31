import { Mic } from "lucide-react";


function AudioLevelMeter({
    level = 0,
    label = "Audio level",
    showValue = false,
}) {
    const numericLevel = Number(level);

    const safeLevel = Math.min(
        100,
        Math.max(
            0,
            Number.isFinite(numericLevel)
                ? numericLevel
                : 0
        )
    );


    let intensity = "low";

    if (safeLevel >= 75) {
        intensity = "high";
    } else if (safeLevel >= 40) {
        intensity = "medium";
    }


    return (
        <div
            className={
                `audio-level-meter audio-level-meter-${intensity}`
            }
        >

            <div className="audio-level-meter-header">

                <div className="audio-level-meter-label">

                    <Mic size={15} />

                    <span>
                        {label}
                    </span>

                </div>


                {showValue && (
                    <span className="audio-level-meter-value">
                        {Math.round(safeLevel)}%
                    </span>
                )}

            </div>


            <div
                className="audio-level-meter-track"
                role="progressbar"
                aria-label={label}
                aria-valuenow={Math.round(
                    safeLevel
                )}
                aria-valuemin="0"
                aria-valuemax="100"
            >
                <div
                    className="audio-level-meter-fill"
                    style={{
                        width: `${safeLevel}%`,
                    }}
                />
            </div>

        </div>
    );
}


export default AudioLevelMeter;
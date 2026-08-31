import { useMemo } from "react";
import { Brain, ShieldCheck } from "lucide-react";


function normalizeProbability(value) {
    const number = Number(value);

    if (!Number.isFinite(number)) {
        return 0;
    }

    if (number >= 0 && number <= 1) {
        return number * 100;
    }

    return Math.min(
        100,
        Math.max(0, number)
    );
}


function getGaugeState(probability) {
    if (probability >= 70) {
        return {
            label: "High Risk",
            description:
                "Strong AI voice characteristics detected.",
            className: "high",
        };
    }

    if (probability >= 40) {
        return {
            label: "Suspicious",
            description:
                "Some synthetic voice characteristics detected.",
            className: "medium",
        };
    }

    return {
        label: "Likely Human",
        description:
            "Voice currently appears predominantly human.",
        className: "low",
    };
}


function ProbabilityGauge({
    aiProbability = 0,
    size = "large",
    showDescription = true,
}) {
    const probability =
        normalizeProbability(
            aiProbability
        );


    const state = useMemo(
        () => getGaugeState(probability),
        [probability]
    );


    const circumference = 2 * Math.PI * 82;

    const strokeOffset =
        circumference -
        (probability / 100) *
            circumference;


    return (
        <div
            className={
                `probability-gauge probability-gauge-${size} ${state.className}`
            }
        >

            <div className="probability-gauge-visual">

                <svg
                    className="probability-gauge-svg"
                    viewBox="0 0 200 200"
                    aria-hidden="true"
                >

                    <circle
                        className="probability-gauge-track"
                        cx="100"
                        cy="100"
                        r="82"
                        fill="none"
                        strokeWidth="12"
                    />

                    <circle
                        className="probability-gauge-progress"
                        cx="100"
                        cy="100"
                        r="82"
                        fill="none"
                        strokeWidth="12"
                        strokeLinecap="round"
                        strokeDasharray={
                            circumference
                        }
                        strokeDashoffset={
                            strokeOffset
                        }
                        transform="rotate(-90 100 100)"
                    />

                </svg>


                <div className="probability-gauge-center">

                    <div className="probability-gauge-icon">

                        {probability >= 50 ? (
                            <Brain size={20} />
                        ) : (
                            <ShieldCheck size={20} />
                        )}

                    </div>

                    <strong>
                        {probability.toFixed(1)}%
                    </strong>

                    <span>
                        AI probability
                    </span>

                </div>

            </div>


            <div className="probability-gauge-info">

                <h3>
                    {state.label}
                </h3>

                {showDescription && (
                    <p>
                        {state.description}
                    </p>
                )}

            </div>

        </div>
    );
}


export default ProbabilityGauge;
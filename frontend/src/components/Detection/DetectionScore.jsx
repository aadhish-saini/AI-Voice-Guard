import { Brain, UserRound } from "lucide-react";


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


function DetectionScore({
    aiProbability = 0,
    humanProbability = 0,
}) {
    const ai = normalizeProbability(
        aiProbability
    );

    const human = normalizeProbability(
        humanProbability
    );


    return (
        <div className="detection-score">

            <div className="detection-score-header">

                <div>
                    <span className="detection-score-eyebrow">
                        Voice classification
                    </span>

                    <h3>
                        Detection confidence
                    </h3>
                </div>

                <span className="detection-score-live">
                    LIVE
                </span>

            </div>


            <div className="detection-score-values">

                <div className="score-value human">

                    <div className="score-value-icon">
                        <UserRound size={18} />
                    </div>

                    <div className="score-value-content">

                        <span>
                            Human voice
                        </span>

                        <strong>
                            {human.toFixed(1)}%
                        </strong>

                    </div>

                </div>


                <div className="score-value ai">

                    <div className="score-value-icon">
                        <Brain size={18} />
                    </div>

                    <div className="score-value-content">

                        <span>
                            AI-generated
                        </span>

                        <strong>
                            {ai.toFixed(1)}%
                        </strong>

                    </div>

                </div>

            </div>


            <div className="detection-score-bar">

                <div
                    className="detection-human-bar"
                    style={{
                        width: `${human}%`,
                    }}
                />

                <div
                    className="detection-ai-bar"
                    style={{
                        width: `${ai}%`,
                    }}
                />

            </div>


            <div className="detection-score-scale">

                <span>
                    Human
                </span>

                <span>
                    AI-generated
                </span>

            </div>

        </div>
    );
}


export default DetectionScore;
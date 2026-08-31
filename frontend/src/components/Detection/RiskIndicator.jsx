import {
    AlertTriangle,
    CheckCircle2,
    ShieldAlert,
} from "lucide-react";


const RISK_CONFIG = {
    LOW: {
        label: "Low Risk",
        description:
            "No significant signs of synthetic voice detected.",
        icon: CheckCircle2,
        className: "low",
    },

    MEDIUM: {
        label: "Medium Risk",
        description:
            "Some characteristics may indicate synthetic speech.",
        icon: AlertTriangle,
        className: "medium",
    },

    HIGH: {
        label: "High Risk",
        description:
            "Strong characteristics of AI-generated voice detected.",
        icon: ShieldAlert,
        className: "high",
    },
};


function RiskIndicator({
    riskLevel = "LOW",
    aiProbability = 0,
    compact = false,
}) {
    const normalizedRisk =
        String(riskLevel).toUpperCase();

    const config =
        RISK_CONFIG[normalizedRisk] ||
        RISK_CONFIG.LOW;

    const Icon = config.icon;

    const probability = Math.min(
        100,
        Math.max(
            0,
            Number(aiProbability) || 0
        )
    );


    if (compact) {
        return (
            <div
                className={
                    `risk-indicator risk-indicator-compact ${config.className}`
                }
            >

                <span className="risk-indicator-icon">
                    <Icon size={17} />
                </span>

                <span className="risk-indicator-label">
                    {config.label}
                </span>

            </div>
        );
    }


    return (
        <div
            className={
                `risk-indicator ${config.className}`
            }
        >

            <div className="risk-indicator-header">

                <div className="risk-indicator-title">

                    <div className="risk-indicator-icon">
                        <Icon size={22} />
                    </div>

                    <div>
                        <span className="risk-indicator-eyebrow">
                            Current assessment
                        </span>

                        <h3>
                            {config.label}
                        </h3>
                    </div>

                </div>


                <div className="risk-indicator-score">
                    <strong>
                        {probability.toFixed(1)}%
                    </strong>

                    <span>
                        AI probability
                    </span>
                </div>

            </div>


            <div className="risk-indicator-description">
                {config.description}
            </div>


            <div className="risk-meter">

                <div className="risk-meter-track">

                    <div
                        className="risk-meter-fill"
                        style={{
                            width: `${probability}%`,
                        }}
                    />

                </div>

                <div className="risk-meter-labels">
                    <span>
                        Human
                    </span>

                    <span>
                        AI Generated
                    </span>
                </div>

            </div>

        </div>
    );
}


export default RiskIndicator;
import {
    Signal,
    SignalHigh,
    SignalLow,
    SignalMedium,
    SignalZero,
} from "lucide-react";


const QUALITY_CONFIG = {
    excellent: {
        label: "Excellent",
        icon: SignalHigh,
        variant: "excellent",
    },

    good: {
        label: "Good",
        icon: SignalHigh,
        variant: "good",
    },

    fair: {
        label: "Fair",
        icon: SignalMedium,
        variant: "fair",
    },

    poor: {
        label: "Poor",
        icon: SignalLow,
        variant: "poor",
    },

    none: {
        label: "No signal",
        icon: SignalZero,
        variant: "none",
    },
};


function CallQualityIndicator({
    quality = "good",
    latency,
    compact = false,
}) {
    const config =
        QUALITY_CONFIG[quality] ||
        QUALITY_CONFIG.good;

    const Icon = config.icon;


    return (
        <div
            className={
                `call-quality call-quality-${config.variant} ${
                    compact
                        ? "call-quality-compact"
                        : ""
                }`
            }
        >

            <div className="call-quality-icon">
                <Icon size={compact ? 17 : 19} />
            </div>


            <div className="call-quality-content">

                <span className="call-quality-label">
                    {config.label}
                </span>

                {!compact &&
                    latency !== undefined &&
                    latency !== null && (
                        <span className="call-quality-latency">
                            {latency} ms
                        </span>
                    )}

            </div>

        </div>
    );
}


export default CallQualityIndicator;
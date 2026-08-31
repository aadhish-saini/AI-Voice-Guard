import {
    Activity,
    AlertTriangle,
    Brain,
    Phone,
    ShieldCheck,
} from "lucide-react";


const ICONS = {
    activity: Activity,
    calls: Phone,
    ai: Brain,
    warning: AlertTriangle,
    protection: ShieldCheck,
};


function StatCard({
    title,
    value = "0",
    description,
    icon = "activity",
    trend,
    trendLabel,
    variant = "default",
}) {
    const Icon =
        typeof icon === "string"
            ? ICONS[icon] || ICONS.activity
            : icon || ICONS.activity;


    return (
        <article
            className={
                `stat-card stat-card-${variant}`
            }
        >

            <div className="stat-card-top">

                <div className="stat-card-icon">
                    <Icon size={20} />
                </div>


                {trend !== undefined && (
                    <div
                        className={
                            `stat-card-trend ${
                                Number(trend) >= 0
                                    ? "positive"
                                    : "negative"
                            }`
                        }
                    >
                        <span>
                            {Number(trend) >= 0
                                ? "+"
                                : ""}
                            {trend}%
                        </span>

                        {trendLabel && (
                            <small>
                                {trendLabel}
                            </small>
                        )}
                    </div>
                )}

            </div>


            <div className="stat-card-body">

                <span className="stat-card-title">
                    {title}
                </span>

                <strong className="stat-card-value">
                    {value}
                </strong>

                {description && (
                    <span className="stat-card-description">
                        {description}
                    </span>
                )}

            </div>

        </article>
    );
}


export default StatCard;
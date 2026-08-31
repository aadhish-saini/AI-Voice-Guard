import {
    FileSearch,
    History,
    Inbox,
    Phone,
    ShieldCheck,
} from "lucide-react";


const ICONS = {
    history: History,
    calls: Phone,
    detection: ShieldCheck,
    search: FileSearch,
    default: Inbox,
};


function EmptyState({
    icon = "default",
    title = "Nothing here yet",
    description = "There is currently no information to display.",
    action = null,
}) {
    const Icon =
        typeof icon === "string"
            ? ICONS[icon] || ICONS.default
            : icon || ICONS.default;


    return (
        <div className="empty-state">

            <div className="empty-state-icon">
                <Icon size={28} />
            </div>


            <div className="empty-state-content">

                <h3>
                    {title}
                </h3>

                <p>
                    {description}
                </p>

            </div>


            {action && (
                <div className="empty-state-action">
                    {action}
                </div>
            )}

        </div>
    );
}


export default EmptyState;
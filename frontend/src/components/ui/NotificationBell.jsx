import { Bell } from "lucide-react";


function NotificationBell({
    unreadCount = 0,
    onClick,
}) {
    const count = Math.max(
        0,
        Number(unreadCount) || 0
    );


    return (
        <button
            type="button"
            className="notification-bell"
            onClick={onClick}
            aria-label={
                count > 0
                    ? `${count} unread notifications`
                    : "Notifications"
            }
            title="Notifications"
        >

            <Bell size={20} />


            {count > 0 && (
                <span className="notification-bell-count">
                    {count > 99
                        ? "99+"
                        : count}
                </span>
            )}

        </button>
    );
}


export default NotificationBell;
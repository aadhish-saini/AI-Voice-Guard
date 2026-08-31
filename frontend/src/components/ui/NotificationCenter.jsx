import {
    AlertTriangle,
    Bell,
    CheckCircle2,
    Info,
    ShieldAlert,
    X,
} from "lucide-react";


const ICONS = {
    success: CheckCircle2,
    warning: AlertTriangle,
    danger: ShieldAlert,
    error: ShieldAlert,
    info: Info,
};


function NotificationCenter({
    notifications = [],
    isOpen = false,
    onClose,
    onClear,
    onNotificationClick,
}) {
    if (!isOpen) {
        return null;
    }


    return (
        <div
            className="notification-center"
            role="dialog"
            aria-label="Notifications"
        >

            <div className="notification-center-header">

                <div className="notification-center-title">

                    <div className="notification-center-icon">
                        <Bell size={18} />
                    </div>

                    <div>
                        <h3>
                            Notifications
                        </h3>

                        <span>
                            {notifications.length} recent{" "}
                            {notifications.length === 1
                                ? "event"
                                : "events"}
                        </span>
                    </div>

                </div>


                <div className="notification-center-actions">

                    {notifications.length > 0 && (
                        <button
                            type="button"
                            onClick={onClear}
                            className="notification-clear-button"
                        >
                            Clear all
                        </button>
                    )}

                    <button
                        type="button"
                        onClick={onClose}
                        className="notification-close-button"
                        aria-label="Close notifications"
                    >
                        <X size={18} />
                    </button>

                </div>

            </div>


            <div className="notification-list">

                {notifications.length === 0 ? (
                    <div className="notification-empty">

                        <div className="notification-empty-icon">
                            <Bell size={24} />
                        </div>

                        <strong>
                            You're all caught up
                        </strong>

                        <span>
                            New security and call events
                            will appear here.
                        </span>

                    </div>
                ) : (
                    notifications.map(
                        (notification) => {
                            const type =
                                notification.type ||
                                "info";

                            const Icon =
                                ICONS[type] ||
                                ICONS.info;

                            return (
                                <button
                                    type="button"
                                    key={
                                        notification.id
                                    }
                                    className={
                                        `notification-item notification-${type}`
                                    }
                                    onClick={() =>
                                        onNotificationClick?.(
                                            notification
                                        )
                                    }
                                >

                                    <div className="notification-item-icon">
                                        <Icon size={17} />
                                    </div>


                                    <div className="notification-item-content">

                                        <div className="notification-item-heading">

                                            <strong>
                                                {notification.title ||
                                                    "Notification"}
                                            </strong>

                                            {notification.time && (
                                                <time>
                                                    {
                                                        notification.time
                                                    }
                                                </time>
                                            )}

                                        </div>


                                        <p>
                                            {notification.message ||
                                                ""}
                                        </p>

                                    </div>


                                    {notification.unread && (
                                        <span className="notification-unread-dot" />
                                    )}

                                </button>
                            );
                        }
                    )
                )}

            </div>

        </div>
    );
}


export default NotificationCenter;
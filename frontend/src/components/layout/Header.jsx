import {
    Menu,
    ShieldCheck,
} from "lucide-react";

import NotificationBell from "../ui/NotificationBell";
import Avatar from "../ui/Avatar";


function Header({
    title = "Dashboard",
    description,
    protectionActive = true,
    unreadNotifications = 0,
    onNotificationClick,
    onMenuClick,
    userName = "Aadhish Saini",
    userAvatar,
}) {
    return (
        <header className="app-header">

            <div className="header-left">

                {onMenuClick && (
                    <button
                        type="button"
                        className="header-menu-button"
                        onClick={onMenuClick}
                        aria-label="Open navigation"
                    >
                        <Menu size={21} />
                    </button>
                )}


                <div className="header-page-info">

                    <div className="header-title-row">

                        <h1>
                            {title}
                        </h1>

                    </div>


                    {description && (
                        <p>
                            {description}
                        </p>
                    )}

                </div>

            </div>


            <div className="header-right">

                <div
                    className={
                        `header-protection-status ${
                            protectionActive
                                ? "active"
                                : "inactive"
                        }`
                    }
                >

                    <span className="header-protection-icon">
                        <ShieldCheck size={16} />
                    </span>

                    <span className="header-protection-text">

                        {protectionActive
                            ? "Protection active"
                            : "Protection inactive"}

                    </span>

                    <span className="header-protection-dot" />

                </div>


                <NotificationBell
                    unreadCount={
                        unreadNotifications
                    }
                    onClick={
                        onNotificationClick
                    }
                />


                <div className="header-divider" />


                <button
                    type="button"
                    className="header-profile"
                >

                    <Avatar
                        name={userName}
                        src={userAvatar}
                        size="small"
                    />

                    <div className="header-profile-info">

                        <strong>
                            {userName}
                        </strong>

                        <span>
                            Protected user
                        </span>

                    </div>

                </button>

            </div>

        </header>
    );
}


export default Header;
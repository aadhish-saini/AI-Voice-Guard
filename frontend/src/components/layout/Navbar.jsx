import {
    Bell,
    ChevronDown,
    Menu,
    ShieldCheck,
} from "lucide-react";


function Navbar({
    title = "Dashboard",
    systemOnline = true,
    onMenuClick,
}) {
    return (
        <header className="top-navbar">

            <div className="navbar-left">

                <button
                    type="button"
                    className="mobile-menu-button"
                    onClick={onMenuClick}
                    aria-label="Open navigation"
                >
                    <Menu size={21} />
                </button>


                <div className="navbar-mobile-brand">

                    <div className="navbar-mobile-logo">
                        <ShieldCheck size={18} />
                    </div>

                    <span>
                        AI Voice Guard
                    </span>

                </div>


                <div className="navbar-page-title">

                    <span>
                        Security Center
                    </span>

                    <span className="navbar-title-separator">
                        /
                    </span>

                    <strong>
                        {title}
                    </strong>

                </div>

            </div>


            <div className="navbar-right">

                <div
                    className={
                        `engine-status ${
                            systemOnline
                                ? "online"
                                : "offline"
                        }`
                    }
                >

                    <span className="engine-status-dot" />

                    <span className="engine-status-text">
                        {systemOnline
                            ? "Detection engine ready"
                            : "Engine offline"}
                    </span>

                </div>


                <button
                    type="button"
                    className="notification-button"
                    aria-label="Notifications"
                >
                    <Bell size={19} />

                    <span className="notification-indicator" />
                </button>


                <button
                    type="button"
                    className="profile-button"
                >

                    <div className="profile-avatar">
                        AS
                    </div>

                    <div className="profile-details">

                        <strong>
                            Aadhish
                        </strong>

                        <span>
                            Administrator
                        </span>

                    </div>

                    <ChevronDown
                        size={16}
                        className="profile-chevron"
                    />

                </button>

            </div>

        </header>
    );
}


export default Navbar;
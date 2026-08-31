import {
    Activity,
    History,
    LayoutDashboard,
    Phone,
    Settings,
    ShieldCheck,
    X,
} from "lucide-react";


const NAVIGATION_ITEMS = [
    {
        id: "dashboard",
        label: "Dashboard",
        icon: LayoutDashboard,
    },
    {
        id: "active-call",
        label: "Active Call",
        icon: Phone,
    },
    {
        id: "history",
        label: "Call History",
        icon: History,
    },
];


function Sidebar({
    activePage = "dashboard",
    onNavigate,
    isMobileOpen = false,
    onClose,
}) {
    const handleNavigation = (page) => {
        if (onNavigate) {
            onNavigate(page);
        }

        if (onClose) {
            onClose();
        }
    };


    return (
        <>
            {isMobileOpen && (
                <div
                    className="sidebar-overlay"
                    onClick={onClose}
                    aria-hidden="true"
                />
            )}


            <aside
                className={
                    `app-sidebar ${
                        isMobileOpen
                            ? "mobile-open"
                            : ""
                    }`
                }
            >

                <div className="sidebar-header">

                    <div className="sidebar-brand">

                        <div className="sidebar-logo">
                            <ShieldCheck size={22} />
                        </div>

                        <div className="sidebar-brand-text">

                            <strong>
                                AI Voice Guard
                            </strong>

                            <span>
                                Real-time protection
                            </span>

                        </div>

                    </div>


                    <button
                        type="button"
                        className="sidebar-close-button"
                        onClick={onClose}
                        aria-label="Close navigation"
                    >
                        <X size={20} />
                    </button>

                </div>


                <div className="sidebar-system-status">

                    <span className="system-status-dot" />

                    <div>
                        <strong>
                            System Online
                        </strong>

                        <span>
                            Protection active
                        </span>
                    </div>

                </div>


                <nav
                    className="sidebar-navigation"
                    aria-label="Main navigation"
                >

                    <span className="sidebar-section-label">
                        MONITOR
                    </span>

                    {NAVIGATION_ITEMS.map(
                        (item) => {

                            const Icon =
                                item.icon;

                            const isActive =
                                activePage === item.id;

                            return (
                                <button
                                    key={item.id}
                                    type="button"
                                    className={
                                        `sidebar-nav-item ${
                                            isActive
                                                ? "active"
                                                : ""
                                        }`
                                    }
                                    onClick={() =>
                                        handleNavigation(
                                            item.id
                                        )
                                    }
                                >

                                    <Icon
                                        size={19}
                                        strokeWidth={
                                            isActive
                                                ? 2.2
                                                : 1.9
                                        }
                                    />

                                    <span>
                                        {item.label}
                                    </span>

                                    {item.id ===
                                        "active-call" && (
                                        <span className="nav-live-indicator">
                                            <span />
                                            LIVE
                                        </span>
                                    )}

                                </button>
                            );
                        }
                    )}


                    <span className="sidebar-section-label settings-label">
                        SYSTEM
                    </span>


                    <button
                        type="button"
                        className={
                            `sidebar-nav-item ${
                                activePage ===
                                "settings"
                                    ? "active"
                                    : ""
                            }`
                        }
                        onClick={() =>
                            handleNavigation(
                                "settings"
                            )
                        }
                    >

                        <Settings
                            size={19}
                            strokeWidth={1.9}
                        />

                        <span>
                            Settings
                        </span>

                    </button>

                </nav>


                <div className="sidebar-bottom">

                    <div className="sidebar-protection-card">

                        <div className="protection-card-icon">
                            <Activity size={18} />
                        </div>

                        <div className="protection-card-content">

                            <strong>
                                Voice protection
                            </strong>

                            <span>
                                Monitoring is active
                            </span>

                        </div>

                        <span className="protection-active-dot" />

                    </div>


                    <div className="sidebar-version">
                        AI Voice Guard&nbsp; • &nbsp;v1.0
                    </div>

                </div>

            </aside>
        </>
    );
}


export default Sidebar;
import {
    BarChart3,
    History,
    LayoutDashboard,
    PhoneCall,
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
        icon: PhoneCall,
    },
    {
        id: "history",
        label: "Call History",
        icon: History,
    },
    {
        id: "analytics",
        label: "Analytics",
        icon: BarChart3,
    },
];


function Sidebar({
    activePage = "dashboard",
    onNavigate,
    isOpen = true,
    onClose,
}) {
    const handleNavigation = (page) => {
        onNavigate?.(page);
    };


    return (
        <aside
            className={
                `app-sidebar ${
                    isOpen
                        ? "app-sidebar-open"
                        : "app-sidebar-closed"
                }`
            }
        >

            <div className="sidebar-header">

                <div className="sidebar-brand">

                    <div className="sidebar-brand-icon">
                        <ShieldCheck size={21} />
                    </div>

                    <div className="sidebar-brand-text">

                        <strong>
                            VoiceGuard
                        </strong>

                        <span>
                            AI Protection
                        </span>

                    </div>

                </div>


                {onClose && (
                    <button
                        type="button"
                        className="sidebar-close-button"
                        onClick={onClose}
                        aria-label="Close navigation"
                    >
                        <X size={19} />
                    </button>
                )}

            </div>


            <nav className="sidebar-navigation">

                <span className="sidebar-section-label">
                    MAIN MENU
                </span>


                <div className="sidebar-navigation-list">

                    {NAVIGATION_ITEMS.map(
                        (item) => {
                            const Icon =
                                item.icon;

                            const isActive =
                                activePage ===
                                item.id;

                            return (
                                <button
                                    type="button"
                                    key={item.id}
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

                                    <span className="sidebar-nav-icon">
                                        <Icon size={19} />
                                    </span>

                                    <span className="sidebar-nav-label">
                                        {item.label}
                                    </span>

                                    {item.id ===
                                        "active-call" && (
                                        <span className="sidebar-live-dot" />
                                    )}

                                </button>
                            );
                        }
                    )}

                </div>


                <span className="sidebar-section-label sidebar-section-label-settings">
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

                    <span className="sidebar-nav-icon">
                        <Settings size={19} />
                    </span>

                    <span className="sidebar-nav-label">
                        Settings
                    </span>

                </button>

            </nav>


            <div className="sidebar-footer">

                <div className="sidebar-protection-card">

                    <div className="sidebar-protection-icon">
                        <ShieldCheck size={18} />
                    </div>

                    <div className="sidebar-protection-content">

                        <strong>
                            Protection active
                        </strong>

                        <span>
                            Real-time monitoring
                        </span>

                    </div>

                    <span className="sidebar-protection-status" />

                </div>


                <div className="sidebar-footer-text">
                    VoiceGuard
                    <span>
                        AI Voice Protection
                    </span>
                </div>

            </div>

        </aside>
    );
}


export default Sidebar;
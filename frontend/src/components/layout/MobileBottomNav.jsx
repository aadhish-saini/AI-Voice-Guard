import {
    BarChart3,
    History,
    LayoutDashboard,
    PhoneCall,
} from "lucide-react";


const NAVIGATION_ITEMS = [
    {
        id: "dashboard",
        label: "Home",
        icon: LayoutDashboard,
    },
    {
        id: "active-call",
        label: "Call",
        icon: PhoneCall,
    },
    {
        id: "history",
        label: "History",
        icon: History,
    },
    {
        id: "analytics",
        label: "Analytics",
        icon: BarChart3,
    },
];


function MobileBottomNav({
    activePage = "dashboard",
    onNavigate,
}) {
    return (
        <nav
            className="mobile-bottom-nav"
            aria-label="Mobile navigation"
        >
            {NAVIGATION_ITEMS.map((item) => {
                const Icon = item.icon;

                const isActive =
                    activePage === item.id;

                return (
                    <button
                        type="button"
                        key={item.id}
                        className={
                            `mobile-bottom-nav-item ${
                                isActive
                                    ? "active"
                                    : ""
                            }`
                        }
                        onClick={() =>
                            onNavigate?.(item.id)
                        }
                        aria-current={
                            isActive
                                ? "page"
                                : undefined
                        }
                    >
                        <span className="mobile-bottom-nav-icon">
                            <Icon size={19} />
                        </span>

                        <span className="mobile-bottom-nav-label">
                            {item.label}
                        </span>

                        {item.id ===
                            "active-call" &&
                            isActive && (
                                <span className="mobile-bottom-nav-live" />
                            )}
                    </button>
                );
            })}
        </nav>
    );
}


export default MobileBottomNav;
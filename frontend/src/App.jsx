import React, { useState } from "react";
import {
    Activity,
    History,
    LayoutDashboard,
    Menu,
    Phone,
    PhoneCall,
    Settings,
    ShieldCheck,
    X,
} from "lucide-react";

import { CallProvider, useCall } from "./context/CallContext";
import Dashboard from "./pages/Dashboard";
import ActiveCall from "./pages/ActiveCall";
import CallHistory from "./pages/CallHistory";
import SettingsPage from "./pages/Settings";

import NotificationBell from "./components/ui/NotificationBell";
import NotificationCenter from "./components/ui/NotificationCenter";
import Toast from "./components/ui/Toast";
import ToastContainer from "./components/ui/ToastContainer";
import MobileBottomNav from "./components/layout/MobileBottomNav";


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
    {
        id: "settings",
        label: "Settings",
        icon: Settings,
    },
];


function AppContent() {
    const [activePage, setActivePage] = useState("dashboard");
    const [sidebarMobileOpen, setSidebarMobileOpen] = useState(false);
    const [notificationsOpen, setNotificationsOpen] = useState(false);

    const {
        activeCall,
        notifications,
        toasts,
        removeToast,
        clearNotifications,
        detection,
    } = useCall();

    const unreadCount = notifications.filter((n) => n.unread).length;

    const navigateTo = (pageId) => {
        setActivePage(pageId);
        setSidebarMobileOpen(false);
    };

    const renderPage = () => {
        switch (activePage) {
            case "active-call":
                return <ActiveCall onNavigateToHistory={() => navigateTo("history")} />;

            case "history":
                return <CallHistory onNavigateToCall={() => navigateTo("active-call")} />;

            case "settings":
                return <SettingsPage />;

            case "dashboard":
            default:
                return (
                    <Dashboard
                        onNavigateToCall={(page) => navigateTo(page || "active-call")}
                    />
                );
        }
    };

    return (
        <div className="app-shell">
            {/* Mobile Sidebar Overlay */}
            {sidebarMobileOpen && (
                <div
                    className="sidebar-overlay"
                    onClick={() => setSidebarMobileOpen(false)}
                    aria-hidden="true"
                />
            )}

            {/* Sidebar Navigation */}
            <aside className={`app-sidebar ${sidebarMobileOpen ? "mobile-open" : ""}`}>
                <div className="sidebar-header">
                    <div className="sidebar-brand">
                        <div className="sidebar-logo">
                            <ShieldCheck size={22} />
                        </div>
                        <div className="sidebar-brand-text">
                            <strong>AI Voice Guard</strong>
                            <span>Real-time protection</span>
                        </div>
                    </div>

                    <button
                        type="button"
                        className="sidebar-close-button"
                        onClick={() => setSidebarMobileOpen(false)}
                        aria-label="Close navigation"
                    >
                        <X size={20} />
                    </button>
                </div>

                <div className="sidebar-system-status">
                    <span className="system-status-dot" />
                    <div>
                        <strong>System Online</strong>
                        <span style={{ fontSize: "0.6875rem", color: "var(--success-700)", display: "block" }}>
                            AI Model Ready (16 kHz)
                        </span>
                    </div>
                </div>

                <nav className="sidebar-navigation">
                    <span className="sidebar-section-label">MONITOR</span>

                    {NAVIGATION_ITEMS.map((item) => {
                        const Icon = item.icon;
                        const isActive = activePage === item.id;
                        const isCallTab = item.id === "active-call";

                        return (
                            <button
                                key={item.id}
                                type="button"
                                className={`sidebar-nav-item ${isActive ? "active" : ""}`}
                                onClick={() => navigateTo(item.id)}
                            >
                                <Icon size={19} strokeWidth={isActive ? 2.2 : 1.9} />
                                <span>{item.label}</span>

                                {isCallTab && activeCall && (
                                    <span className="nav-live-indicator">
                                        <span />
                                        LIVE
                                    </span>
                                )}
                            </button>
                        );
                    })}
                </nav>

                <div className="sidebar-bottom">
                    <div className="sidebar-protection-card">
                        <div className="protection-card-icon">
                            <Activity size={18} />
                        </div>
                        <div className="sidebar-protection-content">
                            <strong>Voice Defense Active</strong>
                            <span>Deepfake analysis on</span>
                        </div>
                    </div>
                    <div className="sidebar-version">
                        AI Voice Guard • v1.0.0
                    </div>
                </div>
            </aside>

            {/* Main Application Area */}
            <main className="app-main">
                {/* Header Navbar */}
                <header className="app-header">
                    <div className="header-left">
                        <button
                            type="button"
                            className="header-menu-button"
                            onClick={() => setSidebarMobileOpen(true)}
                            aria-label="Open navigation"
                        >
                            <Menu size={21} />
                        </button>

                        <div className="header-page-info">
                            <div className="navbar-title">
                                <span className="navbar-section">Security Center</span>
                                <span className="navbar-divider">/</span>
                                <strong>
                                    {NAVIGATION_ITEMS.find((item) => item.id === activePage)?.label}
                                </strong>
                            </div>
                        </div>
                    </div>

                    <div className="header-right">
                        {activeCall ? (
                            <div className="header-protection-status active">
                                <span className="header-protection-dot" />
                                <span className="header-protection-text">
                                    Call Active • {detection.verdict}
                                </span>
                            </div>
                        ) : (
                            <div className="header-protection-status active">
                                <span className="header-protection-dot" />
                                <span className="header-protection-text">Engine Ready</span>
                            </div>
                        )}

                        <NotificationBell
                            unreadCount={unreadCount}
                            onClick={() => setNotificationsOpen((prev) => !prev)}
                        />

                        <div className="header-divider" />

                        <div className="header-profile">
                            <div className="avatar avatar-small">
                                <span>AS</span>
                            </div>
                            <div className="header-profile-info">
                                <strong>Security Admin</strong>
                                <span>Voice Guard</span>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Page Content Container */}
                <section className="app-content">
                    {renderPage()}
                </section>
            </main>

            {/* Mobile Bottom Navigation Bar */}
            <MobileBottomNav
                activePage={activePage}
                onNavigate={navigateTo}
            />

            {/* Flyout Notification Center */}
            <NotificationCenter
                notifications={notifications}
                isOpen={notificationsOpen}
                onClose={() => setNotificationsOpen(false)}
                onClear={clearNotifications}
            />

            {/* Toast Notifications Container */}
            <ToastContainer position="top-right">
                {toasts.map((toast) => (
                    <Toast
                        key={toast.id}
                        title={toast.title}
                        message={toast.message}
                        type={toast.type}
                        duration={toast.duration}
                        onClose={() => removeToast(toast.id)}
                    />
                ))}
            </ToastContainer>
        </div>
    );
}

function App() {
    return (
        <CallProvider>
            <AppContent />
        </CallProvider>
    );
}

export default App;
import { useState } from "react";

import Sidebar from "./Sidebar";
import Header from "./Header";
import NotificationCenter from "../ui/NotificationCenter";


function MainLayout({
    children,
    activePage = "dashboard",
    onNavigate,
    pageTitle = "Dashboard",
    pageDescription,
    protectionActive = true,
    notifications = [],
    onNotificationClick,
    userName = "Aadhish Saini",
    userAvatar,
}) {
    const [sidebarOpen, setSidebarOpen] =
        useState(false);

    const [
        notificationsOpen,
        setNotificationsOpen,
    ] = useState(false);


    const unreadNotifications =
        notifications.filter(
            (notification) =>
                notification.unread
        ).length;


    const handleNavigate = (page) => {
        onNavigate?.(page);
        setSidebarOpen(false);
    };


    const handleNotificationClick = () => {
        setNotificationsOpen(
            (current) => !current
        );
    };


    return (
        <div className="app-layout">

            <Sidebar
                activePage={activePage}
                onNavigate={handleNavigate}
                isOpen={sidebarOpen}
                onClose={() =>
                    setSidebarOpen(false)
                }
            />


            <div className="app-main">

                <Header
                    title={pageTitle}
                    description={
                        pageDescription
                    }
                    protectionActive={
                        protectionActive
                    }
                    unreadNotifications={
                        unreadNotifications
                    }
                    onNotificationClick={
                        handleNotificationClick
                    }
                    onMenuClick={() =>
                        setSidebarOpen(true)
                    }
                    userName={userName}
                    userAvatar={userAvatar}
                />


                <main className="app-content">
                    {children}
                </main>

            </div>


            {sidebarOpen && (
                <button
                    type="button"
                    className="mobile-sidebar-overlay"
                    onClick={() =>
                        setSidebarOpen(false)
                    }
                    aria-label="Close navigation"
                />
            )}


            <NotificationCenter
                notifications={
                    notifications
                }
                isOpen={
                    notificationsOpen
                }
                onClose={() =>
                    setNotificationsOpen(
                        false
                    )
                }
                onNotificationClick={
                    onNotificationClick
                }
            />

        </div>
    );
}


export default MainLayout;
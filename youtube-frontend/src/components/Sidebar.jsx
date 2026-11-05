
import {
    Home,
    History,
    ListVideo,
    UserRound,
    Clapperboard,
    MessageCircle,
    LayoutDashboard
} from "lucide-react";

import { Link, useLocation } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function Sidebar({ open }) {
    const { user } = useContext(AuthContext);
    const location = useLocation();

    if (!open) return null;

    // Get logged-in user's username
    const username = user?.username || user?.user?.username;

    // Sidebar items
    const items = [
        { label: "Home", icon: Home, path: "/" },
        { label: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
        { label: "Subscriptions", icon: Clapperboard, path: "/subscriptions" },
        { label: "History", icon: History, path: "/history" },
        { label: "Playlists", icon: ListVideo, path: "/playlists" },
        { label: "Tweets", icon: MessageCircle, path: "/tweets" },
        { label: "Your channel", icon: UserRound,  path: username 
                ? `/channel/${encodeURIComponent(username)}`
                : "/login"
        }
    ];

    return (
        <aside className="fixed bottom-0 left-0 top-16 z-40 w-60 overflow-y-auto bg-[#0f0f0f] p-3 text-white">

            {items.map(({ label, icon: Icon, path }) => {
                const isActive = label === "Home"
                    ? location.pathname === "/"
                    : location.pathname === path;

                return (
                    <Link
                        key={label}
                        to={path}
                        className={`flex items-center gap-5 rounded-lg px-4 py-3 transition hover:bg-neutral-800 ${
                            isActive ? "bg-neutral-800" : ""
                        }`}
                    >
                        <Icon size={22} />

                        <span className="text-sm">
                            {label}
                        </span>
                    </Link>
                );
            })}

            <hr className="my-4 border-neutral-800" />

            {!user && (
                <p className="px-4 text-sm text-neutral-400">
                    Sign in to like videos, comment, and subscribe.
                </p>
            )}

        </aside>
    );
}

export default Sidebar;


import {
    Menu,
    Search,
    Video,
    Bell,
    UserRound,
    LogOut,
    LockKeyhole,
    ChevronDown,
    UserCircle,
    Settings,
    X
} from "lucide-react";

import {
    useState,
    useContext,
    useEffect,
    useRef
} from "react";

import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { AuthContext } from "../context/AuthContext";

function Navbar({ onMenuClick }) {
    const [search, setSearch] = useState("");
    const [loggingOut, setLoggingOut] = useState(false);
    const [isProfileOpen, setIsProfileOpen] = useState(false);

    const { user, loading, logout } = useContext(AuthContext);

    const navigate = useNavigate();
    const profileRef = useRef(null);

    // Get username and avatar from logged-in user
    const username = user?.username || user?.user?.username;
    const avatar = user?.avatar || user?.user?.avatar;

    const email = user?.email || user?.user?.email;

    // Handle video search
    const handleSearch = (e) => {
        e.preventDefault();

        if (search.trim()) {
            navigate(`/?search=${encodeURIComponent(search.trim())}`);
        }
    };

    // Close profile dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (
                profileRef.current &&
                !profileRef.current.contains(event.target)
            ) {
                setIsProfileOpen(false);
            }
        };

        const handleEscape = (event) => {
            if (event.key === "Escape") {
                setIsProfileOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        document.addEventListener("keydown", handleEscape);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
            document.removeEventListener("keydown", handleEscape);
        };
    }, []);

    // Handle logout
    const handleLogout = async () => {
        if (loggingOut) return;

        setLoggingOut(true);

        try {
            await logout();

            setIsProfileOpen(false);

            toast.success("Logged out successfully");

            navigate("/login", { replace: true });
        } catch (error) {
            toast.error("Unable to log out");
        } finally {
            setLoggingOut(false);
        }
    };

    return (
        <header className="fixed top-0 z-50 flex h-16 w-full items-center justify-between border-b border-neutral-800 bg-[#0f0f0f]/95 px-3 text-white shadow-lg backdrop-blur-md md:px-6">

            {/* LEFT SECTION: Logo and Sidebar */}
            <div className="flex shrink-0 items-center gap-3 md:gap-5">

                <button
                    onClick={onMenuClick}
                    className="rounded-full p-2 transition hover:bg-neutral-800"
                    aria-label="Toggle sidebar"
                >
                    <Menu size={24} />
                </button>

                <Link to="/" className="flex items-center gap-2">
                    <span className="text-2xl font-bold text-red-600">
                        ▶
                    </span>

                    <span className="text-xl font-bold tracking-tight">
                        VidTube
                    </span>
                </Link>
            </div>

            {/* CENTER SECTION: Search */}
            <form
                onSubmit={handleSearch}
                className="mx-4 hidden w-full max-w-xl sm:flex"
            >
                <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search videos..."
                    className="w-full rounded-l-full border border-neutral-700 bg-neutral-900 px-5 py-2.5 text-sm outline-none transition focus:border-blue-500"
                />

                <button
                    type="submit"
                    aria-label="Search"
                    className="rounded-r-full border border-l-0 border-neutral-700 bg-neutral-800 px-5 transition hover:bg-neutral-700"
                >
                    <Search size={20} />
                </button>
            </form>

            {/* RIGHT SECTION: User Actions */}
            <div className="flex shrink-0 items-center gap-2">

                {!loading && user && (
                    <>
                        {/* Upload Video */}
                        <Link
                            to="/upload"
                            className="rounded-full p-2 transition hover:bg-neutral-800"
                            title="Upload video"
                        >
                            <Video size={23} />
                        </Link>

                        {/* Notifications */}
                        <button
                            type="button"
                            className="rounded-full p-2 transition hover:bg-neutral-800"
                            title="Notifications"
                            aria-label="Notifications"
                        >
                            <Bell size={22} />
                        </button>

                        {/* PROFILE DROPDOWN */}
                        <div className="relative" ref={profileRef}>

                            {/* Profile Button */}
                            <button
                                type="button"
                                onClick={() => setIsProfileOpen(!isProfileOpen)}
                                aria-label="Open profile menu"
                                aria-expanded={isProfileOpen}
                                className="flex items-center gap-2 rounded-full p-1 transition hover:bg-neutral-800"
                            >
                                <div className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-neutral-700 ring-2 ring-transparent transition hover:ring-red-500">

                                    {avatar ? (
                                        <img
                                            src={avatar}
                                            alt="Profile"
                                            className="h-full w-full object-cover"
                                        />
                                    ) : (
                                        <span className="font-semibold">
                                            {username
                                                ? username.charAt(0).toUpperCase()
                                                : <UserRound size={22} />
                                            }
                                        </span>
                                    )}

                                </div>

                                <ChevronDown
                                    size={16}
                                    className={`hidden text-gray-400 transition-transform sm:block ${
                                        isProfileOpen ? "rotate-180" : ""
                                    }`}
                                />
                            </button>

                            {/* Dropdown Menu */}
                            {isProfileOpen && (
                                <div className="absolute right-0 top-14 z-[60] w-72 overflow-hidden rounded-2xl border border-neutral-700 bg-[#181818] shadow-2xl shadow-black/50">

                                    {/* User Information */}
                                    <div className="flex items-center gap-3 border-b border-neutral-700 p-4">

                                        <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-neutral-700">

                                            {avatar ? (
                                                <img
                                                    src={avatar}
                                                    alt="Profile"
                                                    className="h-full w-full object-cover"
                                                />
                                            ) : (
                                                <UserRound size={26} />
                                            )}

                                        </div>

                                        <div className="min-w-0">
                                            <h3 className="truncate font-semibold text-white">
                                                {username || "User"}
                                            </h3>

                                            <p className="truncate text-xs text-gray-400">
                                                {email || `@${username || "user"}`}
                                            </p>
                                        </div>

                                    </div>

                                    {/* Profile Options */}
                                    <div className="p-2">

                                        {/* Your Channel */}
                                        <Link
                                            to={`/channel/${encodeURIComponent(username || "")}`}
                                            onClick={() => setIsProfileOpen(false)}
                                            className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-gray-300 transition hover:bg-neutral-700 hover:text-white"
                                        >
                                            <UserCircle size={19} />

                                            <span>
                                                View Your Channel
                                            </span>
                                        </Link>

                                        {/* Settings */}
                                        <Link
                                            to="/settings"
                                            onClick={() => setIsProfileOpen(false)}
                                            className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-gray-300 transition hover:bg-neutral-700 hover:text-white"
                                        >
                                            <Settings size={19} />

                                            <span>
                                                Settings
                                            </span>
                                        </Link>

                                        {/* Change Password */}
                                        <Link
                                            to="/change-password"
                                            onClick={() => setIsProfileOpen(false)}
                                            className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-gray-300 transition hover:bg-neutral-700 hover:text-white"
                                        >
                                            <LockKeyhole size={19} />

                                            <span>
                                                Change Password
                                            </span>
                                        </Link>

                                    </div>

                                    {/* Logout Section */}
                                    <div className="border-t border-neutral-700 p-2">

                                        <button
                                            type="button"
                                            onClick={handleLogout}
                                            disabled={loggingOut}
                                            className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm text-red-400 transition hover:bg-red-500/10 hover:text-red-300 disabled:cursor-not-allowed disabled:opacity-50"
                                        >
                                            {loggingOut ? (
                                                <span className="h-5 w-5 animate-spin rounded-full border-2 border-red-400 border-t-transparent" />
                                            ) : (
                                                <LogOut size={19} />
                                            )}

                                            <span>
                                                {loggingOut
                                                    ? "Logging out..."
                                                    : "Logout"
                                                }
                                            </span>
                                        </button>

                                    </div>

                                </div>
                            )}

                        </div>
                    </>
                )}

                {/* Sign In Button */}
                {!loading && !user && (
                    <Link
                        to="/login"
                        className="flex items-center gap-2 rounded-full border border-neutral-600 px-4 py-2 text-sm font-medium transition hover:border-blue-400 hover:bg-neutral-800"
                    >
                        <UserRound size={18} />
                        Sign in
                    </Link>
                )}

            </div>
        </header>
    );
}

export default Navbar;

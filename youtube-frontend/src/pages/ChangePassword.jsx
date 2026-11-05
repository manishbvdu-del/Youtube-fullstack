
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { Eye, EyeOff, ArrowLeft } from "lucide-react";
import AuthService from "../services/Authservice";

function ChangePassword() {
    const navigate = useNavigate();

    const [oldPassword, setOldPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [showOldPassword, setShowOldPassword] = useState(false);
    const [showNewPassword, setShowNewPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!oldPassword || !newPassword || !confirmPassword) {
            toast.error("Please fill all fields.");
            return;
        }

        if (newPassword.length < 8) {
            toast.error("New password must contain at least 8 characters.");
            return;
        }

        if (newPassword !== confirmPassword) {
            toast.error("New passwords do not match.");
            return;
        }

        if (oldPassword === newPassword) {
            toast.error("New password must be different from old password.");
            return;
        }

        try {
            setLoading(true);

            const passwordData = {
                oldPassword,
                newPassword
            };

            const response = await AuthService.changePassword(passwordData);

            toast.success(
                response?.message || "Password changed successfully!"
            );

            setOldPassword("");
            setNewPassword("");
            setConfirmPassword("");

            navigate("/");
        } catch (error) {
            console.error(
                "Change password error:",
                error.response?.data || error
            );

            toast.error(
                error.response?.data?.message ||
                "Unable to change password."
            );
        } finally {
            setLoading(false);
        }
    };

    const renderPasswordInput = (
        label,
        value,
        setValue,
        visible,
        setVisible
    ) => (
        <div>
            <label className="mb-2 block text-sm font-medium text-gray-300">
                {label}
            </label>

            <div className="relative">
                <input
                    type={visible ? "text" : "password"}
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    placeholder={`Enter ${label.toLowerCase()}`}
                    required
                    className="w-full rounded-lg border border-gray-700 bg-[#0f0f0f] p-3 pr-12 text-white outline-none focus:border-red-500"
                />

                <button
                    type="button"
                    onClick={() => setVisible(!visible)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                >
                    {visible ? (
                        <EyeOff size={20} />
                    ) : (
                        <Eye size={20} />
                    )}
                </button>
            </div>
        </div>
    );

    return (
        <div className="flex min-h-screen items-center justify-center bg-[#0f0f0f] px-4 text-white">

            <form
                onSubmit={handleSubmit}
                className="w-full max-w-md space-y-5 rounded-xl bg-[#181818] p-8"
            >

                <Link
                    to="/"
                    className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white"
                >
                    <ArrowLeft size={18} />
                    Back to Home
                </Link>

                <div className="text-center">
                    <h1 className="text-3xl font-bold">
                        Change Password
                    </h1>

                    <p className="mt-2 text-gray-400">
                        Update your account password
                    </p>
                </div>

                {renderPasswordInput(
                    "Current Password",
                    oldPassword,
                    setOldPassword,
                    showOldPassword,
                    setShowOldPassword
                )}

                {renderPasswordInput(
                    "New Password",
                    newPassword,
                    setNewPassword,
                    showNewPassword,
                    setShowNewPassword
                )}

                {renderPasswordInput(
                    "Confirm New Password",
                    confirmPassword,
                    setConfirmPassword,
                    showConfirmPassword,
                    setShowConfirmPassword
                )}

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full rounded-full bg-red-600 py-3 font-semibold hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    {loading ? "Updating Password..." : "Change Password"}
                </button>

            </form>
        </div>
    );
}

export default ChangePassword;

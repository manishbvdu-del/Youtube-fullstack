
import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import api from "../api/axios";

const Settings = () => {
    const { user, setUser } = useContext(AuthContext);

    // Account details
    const [fullname, setFullname] = useState("");
    const [email, setEmail] = useState("");

    // Image files
    const [avatarFile, setAvatarFile] = useState(null);
    const [coverImageFile, setCoverImageFile] = useState(null);

    // Image previews
    const [avatarPreview, setAvatarPreview] = useState("");
    const [coverPreview, setCoverPreview] = useState("");

    // Loading states
    const [accountLoading, setAccountLoading] = useState(false);
    const [avatarLoading, setAvatarLoading] = useState(false);
    const [coverLoading, setCoverLoading] = useState(false);

    // Success and error messages
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    // Load current user information
    useEffect(() => {
        if (user) {
            setFullname(user.fullname || "");
            setEmail(user.email || "");

            setAvatarPreview(user.avatar || "");
            setCoverPreview(user.coverImage || "");
        }
    }, [user]);

    // Release temporary preview URLs
    useEffect(() => {
        return () => {
            if (avatarPreview.startsWith("blob:")) {
                URL.revokeObjectURL(avatarPreview);
            }

            if (coverPreview.startsWith("blob:")) {
                URL.revokeObjectURL(coverPreview);
            }
        };
    }, [avatarPreview, coverPreview]);

    // Get error message from backend
    const getErrorMessage = (err) => {
        return (
            err.response?.data?.message ||
            err.response?.data?.error ||
            err.message ||
            "Something went wrong"
        );
    };

    // Update account details
    const handleUpdateAccount = async (e) => {
        e.preventDefault();

        setMessage("");
        setError("");

        if (!fullname.trim() || !email.trim()) {
            setError("Full name and email are required");
            return;
        }

        try {
            setAccountLoading(true);

            const response = await api.patch(
                "/users/update-account",
                {
                    fullname: fullname.trim(),
                    email: email.trim()
                }
            );

            const updatedUser = response.data?.data;

            if (updatedUser) {
                setUser(prev => ({
                    ...prev,
                    ...updatedUser
                }));
            }

            setMessage("Account details updated successfully!");
        } catch (err) {
            setError(getErrorMessage(err));
        } finally {
            setAccountLoading(false);
        }
    };

    // Select avatar image
    const handleAvatarChange = (e) => {
        const file = e.target.files?.[0];

        if (!file) return;

        setAvatarFile(file);
        setAvatarPreview(URL.createObjectURL(file));

        setMessage("");
        setError("");
    };

    // Upload avatar image
    const handleUpdateAvatar = async () => {
        setMessage("");
        setError("");

        if (!avatarFile) {
            setError("Please select an avatar image first");
            return;
        }

        try {
            setAvatarLoading(true);

            const formData = new FormData();
            formData.append("avatar", avatarFile);

            const response = await api.patch(
                "/users/avatar",
                formData
            );

            const updatedUser = response.data?.data;

            if (updatedUser) {
                setUser(prev => ({
                    ...prev,
                    ...updatedUser
                }));

                setAvatarPreview(updatedUser.avatar || avatarPreview);
            }

            setAvatarFile(null);
            setMessage("Avatar updated successfully!");
        } catch (err) {
            setError(getErrorMessage(err));
        } finally {
            setAvatarLoading(false);
        }
    };

    // Select cover image
    const handleCoverImageChange = (e) => {
        const file = e.target.files?.[0];

        if (!file) return;

        setCoverImageFile(file);
        setCoverPreview(URL.createObjectURL(file));

        setMessage("");
        setError("");
    };

    // Upload cover image
    const handleUpdateCoverImage = async () => {
        setMessage("");
        setError("");

        if (!coverImageFile) {
            setError("Please select a cover image first");
            return;
        }

        try {
            setCoverLoading(true);

            const formData = new FormData();
            formData.append("coverImage", coverImageFile);

            const response = await api.patch(
                "/users/cover-image",
                formData
            );

            const updatedUser = response.data?.data;

            if (updatedUser) {
                setUser(prev => ({
                    ...prev,
                    ...updatedUser
                }));

                setCoverPreview(
                    updatedUser.coverImage || coverPreview
                );
            }

            setCoverImageFile(null);
            setMessage("Cover image updated successfully!");
        } catch (err) {
            setError(getErrorMessage(err));
        } finally {
            setCoverLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-950 text-white p-4 md:p-8">

            <div className="max-w-3xl mx-auto">

                <h1 className="text-3xl font-bold mb-2">
                    Account Settings
                </h1>

                <p className="text-gray-400 mb-8">
                    Manage your VidTube account and channel appearance.
                </p>

                {/* Success Message */}
                {message && (
                    <div className="bg-green-900/40 text-green-400 p-3 rounded-lg mb-4">
                        {message}
                    </div>
                )}

                {/* Error Message */}
                {error && (
                    <div className="bg-red-900/40 text-red-400 p-3 rounded-lg mb-4">
                        {error}
                    </div>
                )}

                {/* Account Details */}
                <section className="bg-gray-900 border border-gray-800 rounded-xl p-6 mb-6">

                    <h2 className="text-xl font-semibold mb-5">
                        Account Information
                    </h2>

                    <form onSubmit={handleUpdateAccount}>

                        <div className="mb-4">
                            <label className="block text-sm text-gray-300 mb-2">
                                Full Name
                            </label>

                            <input
                                type="text"
                                value={fullname}
                                onChange={(e) => setFullname(e.target.value)}
                                placeholder="Enter your full name"
                                className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 outline-none focus:border-red-500"
                            />
                        </div>

                        <div className="mb-5">
                            <label className="block text-sm text-gray-300 mb-2">
                                Email Address
                            </label>

                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Enter your email"
                                className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 outline-none focus:border-red-500"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={accountLoading}
                            className="bg-red-600 hover:bg-red-700 disabled:opacity-50 px-6 py-3 rounded-lg font-medium"
                        >
                            {accountLoading
                                ? "Updating..."
                                : "Update Account Details"}
                        </button>

                    </form>
                </section>

                {/* Avatar Section */}
                <section className="bg-gray-900 border border-gray-800 rounded-xl p-6 mb-6">

                    <h2 className="text-xl font-semibold mb-5">
                        Profile Avatar
                    </h2>

                    {avatarPreview && (
                        <img
                            src={avatarPreview}
                            alt="Avatar Preview"
                            className="w-28 h-28 rounded-full object-cover mb-5 border-2 border-gray-700"
                        />
                    )}

                    <input
                        type="file"
                        accept="image/*"
                        onChange={handleAvatarChange}
                        className="block w-full text-sm text-gray-400 mb-5"
                    />

                    <button
                        type="button"
                        onClick={handleUpdateAvatar}
                        disabled={avatarLoading || !avatarFile}
                        className="bg-red-600 hover:bg-red-700 disabled:opacity-50 px-6 py-3 rounded-lg font-medium"
                    >
                        {avatarLoading
                            ? "Uploading..."
                            : "Update Avatar"}
                    </button>

                </section>

                {/* Cover Image Section */}
                <section className="bg-gray-900 border border-gray-800 rounded-xl p-6 mb-6">

                    <h2 className="text-xl font-semibold mb-5">
                        Channel Cover Image
                    </h2>

                    {coverPreview && (
                        <img
                            src={coverPreview}
                            alt="Cover Image Preview"
                            className="w-full h-48 object-cover rounded-lg mb-5 border border-gray-700"
                        />
                    )}

                    <input
                        type="file"
                        accept="image/*"
                        onChange={handleCoverImageChange}
                        className="block w-full text-sm text-gray-400 mb-5"
                    />

                    <button
                        type="button"
                        onClick={handleUpdateCoverImage}
                        disabled={coverLoading || !coverImageFile}
                        className="bg-red-600 hover:bg-red-700 disabled:opacity-50 px-6 py-3 rounded-lg font-medium"
                    >
                        {coverLoading
                            ? "Uploading..."
                            : "Update Cover Image"}
                    </button>

                </section>

            </div>
        </div>
    );
};

export default Settings;

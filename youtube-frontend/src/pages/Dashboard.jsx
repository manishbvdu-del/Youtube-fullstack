
import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import useAuth from "../hooks/useAuth";

const Dashboard = () => {
    const navigate = useNavigate();
    const { user } = useAuth();

    const [stats, setStats] = useState({
        totalVideos: 0,
        totalViews: 0,
        totalLikes: 0,
        totalComments: 0,
        totalSubscribers: 0
    });

    const [videos, setVideos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Video action loading state
    const [actionLoading, setActionLoading] = useState("");

    // Edit video modal states
    const [showEditModal, setShowEditModal] = useState(false);
    const [selectedVideo, setSelectedVideo] = useState(null);

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [thumbnail, setThumbnail] = useState(null);
    const [updating, setUpdating] = useState(false);

    // Fetch dashboard statistics and uploaded videos
    const fetchDashboard = useCallback(async () => {
        try {
            setLoading(true);
            setError("");

            const channelId = user?._id || user?.id;

            if (!channelId) {
                throw new Error("User ID not found. Please log in again.");
            }

            const [statsResponse, videosResponse] = await Promise.all([
                api.get(`/dashboard/stats/${channelId}`),
                api.get(`/dashboard/videos/${channelId}`)
            ]);

            setStats(statsResponse.data.data);

            setVideos(
                Array.isArray(videosResponse.data.data)
                    ? videosResponse.data.data
                    : []
            );

        } catch (err) {
            setError(
                err.response?.data?.message ||
                err.message ||
                "Unable to load dashboard data."
            );

        } finally {
            setLoading(false);
        }
    }, [user]);

    useEffect(() => {
        if (user) {
            fetchDashboard();
        }
    }, [user, fetchDashboard]);

    // Open edit modal with existing video details
    const handleOpenEdit = (video) => {
        setSelectedVideo(video);

        setTitle(video.title || "");
        setDescription(video.description || "");
        setThumbnail(null);

        setShowEditModal(true);
    };

    // Close edit modal
    const handleCloseEdit = () => {
        if (updating) return;

        setShowEditModal(false);
        setSelectedVideo(null);

        setTitle("");
        setDescription("");
        setThumbnail(null);
    };

    // Update video
    const handleUpdateVideo = async (event) => {
        event.preventDefault();

        if (!selectedVideo) return;

        if (!title.trim()) {
            alert("Please enter a video title.");
            return;
        }

        try {
            setUpdating(true);

            const formData = new FormData();

            formData.append("title", title.trim());
            formData.append("description", description.trim());

            if (thumbnail) {
                formData.append("thumbnail", thumbnail);
            }

            const response = await api.patch(
                `/videos/${selectedVideo._id}`,
                formData
            );

            const updatedVideo = response.data.data;

            // Update only the edited video in the dashboard
            setVideos((previousVideos) =>
                previousVideos.map((video) =>
                    video._id === selectedVideo._id
                        ? {
                            ...video,
                            ...updatedVideo,
                            title: updatedVideo?.title || title.trim(),
                            description:
                                updatedVideo?.description ??
                                description.trim(),
                            thumbnail:
                                updatedVideo?.thumbnail ||
                                video.thumbnail
                        }
                        : video
                )
            );

            setShowEditModal(false);
            setSelectedVideo(null);
            setTitle("");
            setDescription("");
            setThumbnail(null);

            alert("Video updated successfully!");

        } catch (err) {
            alert(
                err.response?.data?.message ||
                "Unable to update video. Please try again."
            );

        } finally {
            setUpdating(false);
        }
    };

    // Delete video
    const handleDeleteVideo = async (videoId) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this video?"
        );

        if (!confirmed || actionLoading) return;

        try {
            setActionLoading(videoId);

            await api.delete(`/videos/${videoId}`);

            // Remove deleted video from the UI
            setVideos((previousVideos) =>
                previousVideos.filter(
                    (video) => video._id !== videoId
                )
            );

            // Update total video count
            setStats((previousStats) => ({
                ...previousStats,
                totalVideos: Math.max(
                    0,
                    previousStats.totalVideos - 1
                )
            }));

            alert("Video deleted successfully!");

        } catch (err) {
            alert(
                err.response?.data?.message ||
                "Unable to delete video."
            );

        } finally {
            setActionLoading("");
        }
    };

    // Publish or unpublish video
    const handleTogglePublish = async (videoId) => {
        if (actionLoading) return;

        try {
            setActionLoading(videoId);

            const response = await api.patch(
                `/videos/${videoId}/toggle-publish`
            );

            const returnedStatus = response.data.data?.isPublished;

            // Update the publish status in the UI
            setVideos((previousVideos) =>
                previousVideos.map((video) =>
                    video._id === videoId
                        ? {
                            ...video,
                            isPublished:
                                typeof returnedStatus === "boolean"
                                    ? returnedStatus
                                    : !video.isPublished
                        }
                        : video
                )
            );

        } catch (err) {
            alert(
                err.response?.data?.message ||
                "Unable to change publish status."
            );

        } finally {
            setActionLoading("");
        }
    };

    const statCards = [
        {
            title: "Total Videos",
            value: stats.totalVideos,
            icon: "🎬"
        },
        {
            title: "Total Views",
            value: stats.totalViews,
            icon: "👁️"
        },
        {
            title: "Total Likes",
            value: stats.totalLikes,
            icon: "👍"
        },
        {
            title: "Total Comments",
            value: stats.totalComments,
            icon: "💬"
        },
        {
            title: "Subscribers",
            value: stats.totalSubscribers,
            icon: "👥"
        }
    ];

    if (loading) {
        return (
            <div className="min-h-screen bg-[#0f0f0f] text-white flex items-center justify-center">
                Loading dashboard...
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-[#0f0f0f] text-white flex flex-col items-center justify-center gap-4 p-6">
                <p className="text-red-400 text-center">{error}</p>

                <button
                    onClick={fetchDashboard}
                    className="bg-white text-black px-5 py-2 rounded-full"
                >
                    Try Again
                </button>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#0f0f0f] text-white px-4 sm:px-8 py-6">

            {/* Dashboard heading */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
                <div>
                    <h1 className="text-3xl font-bold">
                        Channel Dashboard
                    </h1>

                    <p className="text-gray-400 mt-2">
                        Welcome back, {
                            user?.fullName ||
                            user?.fullname ||
                            user?.username ||
                            "Creator"
                        }
                    </p>
                </div>

                <button
                    onClick={() => navigate("/upload")}
                    className="bg-white text-black px-5 py-3 rounded-full font-semibold hover:bg-gray-200"
                >
                    + Upload Video
                </button>
            </div>

            {/* Dashboard statistics */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5 mb-10">
                {statCards.map((stat) => (
                    <div
                        key={stat.title}
                        className="bg-[#181818] border border-gray-800 rounded-xl p-5"
                    >
                        <div className="flex items-center justify-between mb-4">
                            <p className="text-gray-400 text-sm">
                                {stat.title}
                            </p>

                            <span className="text-2xl">
                                {stat.icon}
                            </span>
                        </div>

                        <h2 className="text-3xl font-bold">
                            {Number(stat.value || 0).toLocaleString()}
                        </h2>
                    </div>
                ))}
            </div>

            {/* Uploaded videos heading */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
                <h2 className="text-xl font-bold">
                    Your Uploaded Videos
                </h2>

                <button
                    onClick={() => navigate("/")}
                    className="text-gray-300 hover:text-white"
                >
                    Explore Videos →
                </button>
            </div>

            {/* Video list */}
            {videos.length === 0 ? (
                <div className="bg-[#181818] rounded-xl p-10 text-center">
                    <div className="text-5xl mb-4">🎬</div>

                    <h3 className="text-xl font-semibold mb-2">
                        No videos uploaded yet
                    </h3>

                    <p className="text-gray-400 mb-5">
                        Upload your first video to start building your channel.
                    </p>

                    <button
                        onClick={() => navigate("/upload")}
                        className="bg-white text-black px-5 py-2 rounded-full font-medium"
                    >
                        Upload Video
                    </button>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                    {videos.map((video) => (
                        <div
                            key={video._id}
                            className="bg-[#181818] rounded-xl overflow-hidden border border-gray-800"
                        >
                            <img
                                src={
                                    video.thumbnail ||
                                    "https://placehold.co/640x360?text=Video"
                                }
                                alt={video.title || "Video thumbnail"}
                                className="w-full aspect-video object-cover"
                            />

                            <div className="p-4">
                                <h3 className="font-semibold text-lg line-clamp-2">
                                    {video.title}
                                </h3>

                                <p className="text-gray-400 text-sm mt-2">
                                    {Number(video.views || 0).toLocaleString()} views
                                </p>

                                <p className="text-gray-500 text-sm mt-1">
                                    {video.isPublished
                                        ? "Published"
                                        : "Unpublished"}
                                </p>

                                {/* Existing View Video button */}
                                <button
                                    onClick={() => navigate(`/watch/${video._id}`)}
                                    className="mt-4 bg-[#303030] hover:bg-[#414141] px-4 py-2 rounded-full text-sm"
                                >
                                    View Video
                                </button>

                                {/* New video management buttons */}
                                <div className="flex flex-wrap gap-2 mt-4">

                                    <button
                                        onClick={() => handleOpenEdit(video)}
                                        disabled={Boolean(actionLoading)}
                                        className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 px-4 py-2 rounded-full text-sm"
                                    >
                                        Edit
                                    </button>

                                    <button
                                        onClick={() => handleTogglePublish(video._id)}
                                        disabled={Boolean(actionLoading)}
                                        className="bg-green-700 hover:bg-green-800 disabled:opacity-50 px-4 py-2 rounded-full text-sm"
                                    >
                                        {actionLoading === video._id
                                            ? "Please wait..."
                                            : video.isPublished
                                                ? "Unpublish"
                                                : "Publish"}
                                    </button>

                                    <button
                                        onClick={() => handleDeleteVideo(video._id)}
                                        disabled={Boolean(actionLoading)}
                                        className="bg-red-600 hover:bg-red-700 disabled:opacity-50 px-4 py-2 rounded-full text-sm"
                                    >
                                        Delete
                                    </button>

                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Edit video modal */}
            {showEditModal && selectedVideo && (
                <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4">

                    <div className="bg-[#202020] w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-xl p-6">

                        <h2 className="text-2xl font-bold mb-5">
                            Edit Video
                        </h2>

                        <form
                            onSubmit={handleUpdateVideo}
                            className="flex flex-col gap-4"
                        >

                            <div>
                                <label className="block text-sm mb-2">
                                    Video Title
                                </label>

                                <input
                                    type="text"
                                    value={title}
                                    onChange={(event) =>
                                        setTitle(event.target.value)
                                    }
                                    className="w-full bg-[#303030] border border-gray-700 rounded-lg p-3 outline-none"
                                    placeholder="Enter video title"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-sm mb-2">
                                    Description
                                </label>

                                <textarea
                                    value={description}
                                    onChange={(event) =>
                                        setDescription(event.target.value)
                                    }
                                    className="w-full bg-[#303030] border border-gray-700 rounded-lg p-3 outline-none"
                                    placeholder="Enter video description"
                                    rows={5}
                                />
                            </div>

                            <div>
                                <label className="block text-sm mb-2">
                                    Current Thumbnail
                                </label>

                                <img
                                    src={selectedVideo.thumbnail}
                                    alt="Current thumbnail"
                                    className="w-48 aspect-video object-cover rounded-lg"
                                />
                            </div>

                            <div>
                                <label className="block text-sm mb-2">
                                    Choose New Thumbnail (Optional)
                                </label>

                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={(event) =>
                                        setThumbnail(
                                            event.target.files?.[0] || null
                                        )
                                    }
                                    className="w-full text-sm"
                                />
                            </div>

                            <div className="flex justify-end gap-3 mt-3">

                                <button
                                    type="button"
                                    onClick={handleCloseEdit}
                                    disabled={updating}
                                    className="bg-gray-600 hover:bg-gray-700 disabled:opacity-50 px-5 py-2 rounded-full"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    disabled={updating}
                                    className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 px-5 py-2 rounded-full"
                                >
                                    {updating
                                        ? "Saving..."
                                        : "Save Changes"}
                                </button>

                            </div>

                        </form>
                    </div>
                </div>
            )}

        </div>
    );
};

export default Dashboard;

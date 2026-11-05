
import React, { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { Play, History as HistoryIcon } from "lucide-react";
import api from "../api/axios";

const History = () => {
    const navigate = useNavigate();

    const [videos, setVideos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Fetch watch history
    const fetchHistory = useCallback(async () => {
        try {
            setLoading(true);
            setError("");

            const response = await api.get("/users/history");

            const data = response.data?.data;

            setVideos(Array.isArray(data) ? data : []);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to load watch history. Please log in."
            );
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchHistory();
    }, [fetchHistory]);

    // Loading state
    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-[#0f0f0f] text-white">
                Loading watch history...
            </div>
        );
    }

    // Error state
    if (error) {
        return (
            <div className="min-h-screen bg-[#0f0f0f] p-6 text-center text-red-400">
                {error}
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#0f0f0f] p-6 text-white">

            <div className="mb-8 flex items-center gap-3">
                <HistoryIcon size={28} />

                <h1 className="text-2xl font-bold">
                    Watch History
                </h1>
            </div>

            {videos.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-24 text-center">
                    <HistoryIcon
                        size={60}
                        className="mb-4 text-neutral-600"
                    />

                    <h2 className="text-xl font-semibold">
                        No watch history yet
                    </h2>

                    <p className="mt-2 text-neutral-400">
                        Videos you watch will appear here.
                    </p>
                </div>
            ) : (
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

                    {videos.map((video) => (
                        <div
                            key={video._id}
                            onClick={() => navigate(`/watch/${video._id}`)}
                            className="cursor-pointer overflow-hidden rounded-xl bg-[#181818] transition hover:bg-neutral-800"
                        >
                            <div className="relative">
                                <img
                                    src={
                                        video.thumbnail?.url ||
                                        video.thumbnail ||
                                        "/placeholder.png"
                                    }
                                    alt={video.title}
                                    className="h-48 w-full object-cover"
                                />

                                <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 transition hover:opacity-100">
                                    <Play size={42} fill="white" />
                                </div>
                            </div>

                            <div className="p-4">
                                <h2 className="line-clamp-2 font-semibold">
                                    {video.title}
                                </h2>

                                <p className="mt-2 text-sm text-neutral-400">
                                    {video.owner?.fullname ||
                                     video.owner?.username ||
                                     "Unknown channel"}
                                </p>

                                <button
                                    onClick={(event) => {
                                        event.stopPropagation();
                                        navigate(`/watch/${video._id}`);
                                    }}
                                    className="mt-4 rounded-lg bg-white px-4 py-2 text-sm font-semibold text-black hover:bg-neutral-300"
                                >
                                    Watch Again
                                </button>
                            </div>
                        </div>
                    ))}

                </div>
            )}
        </div>
    );
};

export default History;

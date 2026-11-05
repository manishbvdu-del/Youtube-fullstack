
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../api/axios";

function Channel() {
    const { username } = useParams();

    const [channel, setChannel] = useState(null);
    const [videos, setVideos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchChannel = async () => {
            try {
                setLoading(true);
                setError("");

                // 1. Fetch channel details using username
                const channelResponse = await api.get(
                    `/users/c/${encodeURIComponent(username)}`
                );

                const channelData = channelResponse.data?.data;

                if (!channelData) {
                    throw new Error("Channel not found");
                }

                setChannel(channelData);

                // 2. Fetch videos uploaded by this channel
                const videoResponse = await api.get("/videos", {
                    params: {
                        userId: channelData._id,
                        page: 1,
                        limit: 20
                    }
                });

                const videoData = videoResponse.data?.data;

                // Handle paginated and non-paginated responses
                const videoList = Array.isArray(videoData)
                    ? videoData
                    : videoData?.docs || [];

                setVideos(videoList);

            } catch (error) {
                console.error(
                    "Failed to fetch channel:",
                    error.response?.data || error.message
                );

                setError(
                    error.response?.data?.message ||
                    error.message ||
                    "Unable to load channel"
                );
            } finally {
                setLoading(false);
            }
        };

        if (username) {
            fetchChannel();
        }
    }, [username]);

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-[#0f0f0f] text-white">
                Loading channel...
            </div>
        );
    }

    if (error || !channel) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-[#0f0f0f] text-center text-red-400">
                {error || "Channel not found"}
            </div>
        );
    }

    const totalViews = videos.reduce(
        (total, video) => total + Number(video.views || 0),
        0
    );

    return (
        <div className="min-h-screen bg-[#0f0f0f] px-4 pb-10 pt-20 text-white md:px-8">

            {/* Cover Image */}
            <div className="h-40 w-full overflow-hidden rounded-xl bg-neutral-800 md:h-64">
                {channel.coverImage && (
                    <img
                        src={channel.coverImage}
                        alt="Channel cover"
                        className="h-full w-full object-cover"
                    />
                )}
            </div>

            {/* Channel Information */}
            <div className="mt-6 flex flex-col gap-5 border-b border-neutral-800 pb-6 sm:flex-row sm:items-center">

                {/* Avatar */}
                <div className="h-28 w-28 shrink-0 overflow-hidden rounded-full bg-neutral-700">
                    {channel.avatar ? (
                        <img
                            src={channel.avatar}
                            alt={channel.username}
                            className="h-full w-full object-cover"
                        />
                    ) : (
                        <div className="flex h-full w-full items-center justify-center text-4xl font-bold">
                            {channel.username?.charAt(0).toUpperCase()}
                        </div>
                    )}
                </div>

                {/* Details */}
                <div>
                    <h1 className="text-2xl font-bold md:text-3xl">
                        {channel.fullname}
                    </h1>

                    <p className="mt-1 text-sm text-gray-400">
                        @{channel.username}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-4 text-sm text-gray-400">
                        <span>
                            {videos.length} videos
                        </span>

                        <span>
                            {totalViews} views
                        </span>
                    </div>
                </div>

            </div>

            {/* Videos Section */}
            <div className="mt-7">

                <h2 className="mb-5 text-xl font-semibold">
                    Videos
                </h2>

                {videos.length === 0 ? (
                    <p className="text-gray-400">
                        This channel has not uploaded any videos yet.
                    </p>
                ) : (
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

                        {videos.map((video) => (
                            <Link
                                key={video._id}
                                to={`/watch/${video._id}`}
                                className="group"
                            >
                                {/* Thumbnail */}
                                <div className="aspect-video overflow-hidden rounded-xl bg-neutral-800">
                                    <img
                                        src={video.thumbnail}
                                        alt={video.title}
                                        className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                                    />
                                </div>

                                {/* Video Details */}
                                <div className="mt-3">
                                    <h3 className="line-clamp-2 font-semibold">
                                        {video.title}
                                    </h3>

                                    <p className="mt-1 text-sm text-gray-400">
                                        {video.views || 0} views
                                    </p>
                                </div>
                            </Link>
                        ))}

                    </div>
                )}

            </div>

        </div>
    );
}

export default Channel;

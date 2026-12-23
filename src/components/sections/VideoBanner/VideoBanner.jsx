
import "./VideoBanner.scss";

import { useRef, useState } from "react";
import { Play, Pause, Volume1, VolumeX } from "lucide-react";

const VideoBanner = ({ content }) => {
    const videoRef = useRef(null);

    const [isMuted, setIsMuted] = useState(true);
    const [isPlaying, setIsPlaying] = useState(false);
    const [videoError, setVideoError] = useState(false);

    if (!content) return null;

    const {
        videoUrl,
        posterImage,
        videoAlt,
        showControls = true,
    } = content;

    console.log("video",videoUrl)

    const handlePlayPause = async () => {
        const video = videoRef.current;

        if (!video) return;

        if (video.paused) {
            try {
                await video.play();
            } catch (error) {
                console.error("Unable to play video:", error);
                setIsPlaying(false);
            }
        } else {
            video.pause();
        }
    };

    const handleMuteToggle = () => {
        const video = videoRef.current;

        if (!video) return;

        video.muted = !video.muted;
        setIsMuted(video.muted);
    };

    const handleVideoError = () => {
        setVideoError(true);
        setIsPlaying(false);
        console.error("Unable to load video:", videoUrl);
    };

    if (!videoUrl) return null;

    return (
        <section className="video-banner">
            {!videoError ? (
                <video
                    ref={videoRef}
                    className="video-banner__media"
                    autoPlay
                    loop
                    muted={isMuted}
                    playsInline
                    preload="metadata"
                    poster={posterImage || undefined}
                    aria-label={videoAlt || "Wellness video"}
                    onPlay={() => setIsPlaying(true)}
                    onPause={() => setIsPlaying(false)}
                    onVolumeChange={(event) =>
                        setIsMuted(event.currentTarget.muted)
                    }
                    onError={handleVideoError}
                >
                    <source src={videoUrl} type="video/mp4" />
                    Your browser does not support HTML video.
                </video>
            ) : (
                posterImage && (
                    <img
                        className="video-banner__media"
                        src={posterImage}
                        alt={videoAlt || ""}
                    />
                )
            )}

            <div
                className="video-banner__overlay"
                aria-hidden="true"
            />

            {showControls && !videoError && (
                <div className="button-controls">
                    <button
                        type="button"
                        className="button-play"
                        onClick={handlePlayPause}
                        aria-label={isPlaying ? "Pause video" : "Play video"}
                    >
                        {isPlaying ? (
                            <Pause size={18} aria-hidden="true" />
                        ) : (
                            <Play size={18} aria-hidden="true" />
                        )}
                    </button>

                    <button
                        type="button"
                        className="button-mute"
                        onClick={handleMuteToggle}
                        aria-label={isMuted ? "Unmute video" : "Mute video"}
                    >
                        {isMuted ? (
                            <VolumeX size={18} aria-hidden="true" />
                        ) : (
                            <Volume1 size={18} aria-hidden="true" />
                        )}
                    </button>
                </div>
            )}
        </section>
    );
};

export default VideoBanner;

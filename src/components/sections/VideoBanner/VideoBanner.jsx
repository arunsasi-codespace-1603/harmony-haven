
import "./VideoBanner.scss";

import { useRef, useState } from "react";
import { Play, Pause, Volume1, VolumeX } from "lucide-react";

const VideoBanner = ({ content }) => {
    const videoRef = useRef(null);

    const [isMuted, setIsMuted] = useState(true);
    const [isPlaying, setIsPlaying] = useState(false);
    const [videoError, setVideoError] = useState(false);

    if (!content?.video?.src) return null;

    const {
        heading,
        video,
        controls = true,
    } = content;

    const {
        src,
        poster,
        alt,
    } = video;

    const handlePlayPause = async () => {
        const element = videoRef.current;

        if (!element) return;

        if (element.paused) {
            try {
                await element.play();
            } catch (error) {
                console.error("Unable to play video:", error);
                setIsPlaying(false);
            }
        } else {
            element.pause();
        }
    };

    const handleMuteToggle = () => {
        const element = videoRef.current;

        if (!element) return;

        element.muted = !element.muted;
        setIsMuted(element.muted);
    };

    const handleVideoError = () => {
        setVideoError(true);
        setIsPlaying(false);
        console.error("Unable to load video:", src);
    };

    return (
        <section
            className="video-banner"
            aria-label={heading || "Wellness video banner"}
        >
            {!videoError ? (
                <video
                    ref={videoRef}
                    className="video-banner__media"
                    autoPlay
                    loop
                    muted={isMuted}
                    playsInline
                    preload="metadata"
                    poster={poster || undefined}
                    aria-label={alt || heading || "Wellness video"}
                    onPlay={() => setIsPlaying(true)}
                    onPause={() => setIsPlaying(false)}
                    onVolumeChange={(event) =>
                        setIsMuted(event.currentTarget.muted)
                    }
                    onError={handleVideoError}
                >
                    <source src={src} type="video/mp4" />
                    Your browser does not support HTML video.
                </video>
            ) : (
                poster && (
                    <img
                        className="video-banner__media"
                        src={poster}
                        alt={alt || ""}
                    />
                )
            )}

            <div
                className="video-banner__overlay"
                aria-hidden="true"
            />

            {controls && !videoError && (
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

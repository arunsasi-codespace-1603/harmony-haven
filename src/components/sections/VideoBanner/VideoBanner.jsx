
import "./VideoBanner.scss";
import { Play, Pause, Volume1, VolumeX } from "lucide-react";
import { useRef, useState } from "react";

const VideoBanner = ({ content }) => {
    console.log(content)
    const [isMuted, setIsMuted] = useState(true);
    const [isPlaying, setIsPlaying] = useState(true);
    const videoElement = useRef(null);

    // Play or pause video
    const playPauseVideo = async () => {
        const video = videoElement.current;

        if (!video) return;

        if (video.paused) {
            try {
                await video.play();
                setIsPlaying(true);
            } catch (error) {
                console.error("Error playing video:", error);
            }
        } else {
            video.pause();
            setIsPlaying(false);
        }
    };

    // Mute or unmute video
    const toggleMuteVideo = () => {
        const video = videoElement.current;

        if (!video) return;

        video.muted = !video.muted;
        setIsMuted(video.muted);
    };

    return (

        <section className="video-banner">
            <video
                ref={videoElement}
                autoPlay
                loop
                muted={isMuted}
                playsInline
                controls={false}
                className="video-banner__media"
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
            >
                <source
                    src={content.videoUrl}
                    type="video/mp4"
                />
            </video>

            <div className="video-banner__overlay"></div>

            <div className="button-controls">
                <button
                    type="button"
                    className="button-play"
                    onClick={playPauseVideo}
                    aria-label={isPlaying ? "Pause video" : "Play video"}
                >
                    {isPlaying ? <Pause size={18} /> : <Play size={18} />}
                </button>

                <button
                    type="button"
                    className="button-mute"
                    onClick={toggleMuteVideo}
                    aria-label={isMuted ? "Unmute video" : "Mute video"}
                >
                    {isMuted ? <VolumeX size={18} /> : <Volume1 size={18} />}
                </button>
            </div>
        </section>
    );
};

export default VideoBanner;

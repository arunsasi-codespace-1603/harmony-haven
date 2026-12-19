import "./Home.scss";
import { useEffect, useState } from "react";

import Navigation from "../../components/ui/Navigation/Navigation";
import Hero from "../../components/ui/Hero/Hero";
import IntroAbout from "../../components/sections/IntroAbout/IntroAbout";
import Services from "../../components/sections/Services/Services";
import HeroBanner from "../../components/sections/HeroBanner/HeroBanner";
import Programs from "../../components/sections/Programs/Programs";
import Contact from "../../components/sections/Contact/Contact";
import Footer from "../../components/ui/Footer/Footer";
import VideoBanner from "../../components/sections/VideoBanner/VideoBanner";

import {
    getHeroBanners,
    getVideoBanners,
} from "../../services/api";

const Home = () => {
    const [banners, setBanners] = useState([]);
    const [videoBanners, setVideoBanners] = useState([]);
    const [serverError, setServerError] = useState("");

    useEffect(() => {
        let isMounted = true;

        const fetchPageBanners = async () => {
            const results = await Promise.allSettled([
                getHeroBanners("homepage"),
                getVideoBanners("homepage"),
            ]);

            if (!isMounted) return;

            const [heroResult, videoResult] = results;

            if (heroResult.status === "fulfilled") {
                setBanners(
                    Array.isArray(heroResult.value)
                        ? heroResult.value
                        : []
                );
            } else {
                console.error(
                    "Error fetching hero banners:",
                    heroResult.reason
                );
            }

            if (videoResult.status === "fulfilled") {
                setVideoBanners(
                    Array.isArray(videoResult.value)
                        ? videoResult.value
                        : []
                );
            } else {
                console.error(
                    "Error fetching video banners:",
                    videoResult.reason
                );
            }

            if (
                heroResult.status === "rejected" &&
                videoResult.status === "rejected"
            ) {
                setServerError("Unable to load page banners.");
            }
        };

        fetchPageBanners();

        return () => {
            isMounted = false;
        };
    }, []);

    const heroBanner = banners.find(
        (banner) => banner.position === "hero"
    );

    const videoBanner = videoBanners.find(
        (banner) => banner.position === "hero"
    );

    return (
        <div className="page-holder">
            <Navigation />

            <main>
                {serverError && (
                    <p role="alert">{serverError}</p>
                )}

                <Hero />
                <IntroAbout />
                <Services />

                {videoBanner && (
                    <VideoBanner content={videoBanner} />
                )}

                <Programs />

                {heroBanner && (
                    <HeroBanner
                        content={heroBanner}
                        position="align-left-bottom"
                    />
                )}

                <Contact />
            </main>

            <Footer />
        </div>
    );
};

export default Home;
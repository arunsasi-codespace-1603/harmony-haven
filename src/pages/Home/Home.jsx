
import "./Home.scss";

import { useEffect, useState } from "react";
import { getPageContent } from "../../services/api";

import Hero from "../../components/ui/Hero/Hero";
import IntroAbout from "../../components/sections/IntroAbout/IntroAbout";
import Services from "../../components/sections/Services/Services";
import VideoBanner from "../../components/sections/VideoBanner/VideoBanner";
import Programs from "../../components/sections/Programs/Programs";
import HeroBanner from "../../components/sections/HeroBanner/HeroBanner";
import Contact from "../../components/sections/Contact/Contact";
import PageLoading from "../../components/ui/PageLoading/PageLoading";

const Home = () => {
    const [pageContent, setPageContent] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const controller = new AbortController();

        const fetchPageContent = async () => {
            try {
                const data = await getPageContent("homepage", {
                    signal: controller.signal,
                });

                setPageContent(data);
            } catch (error) {
                if (error.name === "AbortError") return;

                console.error("Failed to fetch homepage:", error);
                setError("Failed to load homepage content.");
            } finally {
                if (!controller.signal.aborted) {
                    setIsLoading(false);
                }
            }
        };

        fetchPageContent();

        return () => controller.abort();
    }, []);

    if (isLoading) {
        const pageContent = "Loading content, please wait...";
        return (
            <PageLoading content={pageContent} />
        );
    }

    if (error || !pageContent) {
        return (
            <main className="page-error">
                <p role="alert">
                    {error || "Homepage content is unavailable."}
                </p>
            </main>
        );
    }

    const sections = pageContent.sections ?? {};
    const videoBanners = sections.videoBanners ?? [];
    const heroBanners = sections.heroBanners ?? [];

    const heroVideo = videoBanners.find(
        (banner) => banner.position === "hero"
    );

    const homepageHeroBanner = heroBanners.find(
        (banner) =>
            banner.page === "homepage" &&
            banner.position === "about-bottom"
    );

    return (
        <main className="home-page">
            {sections.hero && (
                <Hero content={sections.hero} />
            )}

            {sections.about && (
                <IntroAbout content={sections.about} />
            )}

            {sections.services && (
                <Services content={sections.services} />
            )}

            {heroVideo && (
                <VideoBanner content={heroVideo} />
            )}

            {sections.programs && (
                <Programs content={sections.programs} />
            )}

            {homepageHeroBanner && (
                <HeroBanner
                    content={homepageHeroBanner}
                    position="align-left-bottom"
                />
            )}

            <Contact />
        </main>
    );
};

export default Home;

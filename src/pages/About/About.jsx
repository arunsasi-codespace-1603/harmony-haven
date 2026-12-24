
import "./About.scss";

import { useEffect, useState } from "react";
import { getPageContent } from "../../services/api";

import AboutValues from "../../components/sections/about/AboutValues/AboutValues";
import WellnessGallery from "../../components/sections/about/WellnessGallery/WellnessGallery";
import SectionOverview from "../../components/ui/SectionOverview/SectionOverview";
import PageLoading from "../../components/ui/PageLoading/PageLoading";
import SectionHeroImage from "../../components/ui/SectionHeroImage/SectionHeroImage";

const About = () => {
    const [pageAbout, setPageAbout] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const controller = new AbortController();

        const fetchPageData = async () => {
            try {
                const data = await getPageContent("about", {
                    signal: controller.signal,
                });

                setPageAbout(data);
            } catch (error) {
                if (error.name === "AbortError") return;

                console.error("Failed to fetch About page:", error);
                setError("Unable to load the About page.");
            } finally {
                if (!controller.signal.aborted) {
                    setIsLoading(false);
                }
            }
        };

        fetchPageData();

        return () => controller.abort();
    }, []);

    if (isLoading) {
        const pageContent = "Loading content, please wait...";
        return (
            <PageLoading content={pageContent} />
        );
    }

    if (error || !pageAbout) {
        return (
            <main className="about-page">
                <p role="alert">
                    {error || "About page content is unavailable."}
                </p>
            </main>
        );
    }

    const sections = pageAbout.sections ?? {};
    const galleryItems = sections.wellnessGallery?.items ?? [];

    return (
        <main className="about-page">
            <div className="page-container">
                {sections.hero && (
                    <SectionHeroImage content={sections.hero} />
                )}

                {sections.overview && (
                    <SectionOverview content={sections.overview} />
                )}

                {galleryItems.length > 0 && (
                    <WellnessGallery content={galleryItems} />
                )}

                {sections.whyChooseUs && (
                    <AboutValues content={sections.whyChooseUs} />
                )}
            </div>
        </main>
    );
};

export default About;

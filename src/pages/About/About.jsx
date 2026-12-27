
import "./About.scss";

import { useEffect, useState } from "react";
import { getExpertsByIds, getPageContent } from "../../services/api";

import AboutValues from "../../components/sections/about/AboutValues/AboutValues";
import WellnessGallery from "../../components/sections/about/WellnessGallery/WellnessGallery";
import SectionOverview from "../../components/ui/SectionOverview/SectionOverview";
import PageLoading from "../../components/ui/PageLoading/PageLoading";
import SectionHeroImage from "../../components/ui/SectionHeroImage/SectionHeroImage";
import ExpertsCard from "../../components/ui/ExpertsCard/ExpertsCard";

const About = () => {
    const [pageContent, setPageContent] = useState(null);
    const [featuredExperts, setFeaturedExperts] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [errorMessage, setErrorMessage] = useState("");

    useEffect(() => {
        const controller = new AbortController();

        const fetchAboutPage = async () => {
            try {
                const aboutData = await getPageContent("about", {
                    signal: controller.signal,
                });

                const expertIds =
                    aboutData?.sections?.featuredExpertIds ?? [];

                const experts = expertIds.length
                    ? await getExpertsByIds(expertIds)
                    : [];

                if (controller.signal.aborted) return;

                setPageContent(aboutData);
                setFeaturedExperts(experts);
            } catch (error) {
                if (
                    error.name === "AbortError" ||
                    controller.signal.aborted
                ) {
                    return;
                }

                console.error("Failed to fetch About page:", error);
                setErrorMessage("Unable to load the About page.");
            } finally {
                if (!controller.signal.aborted) {
                    setIsLoading(false);
                }
            }
        };

        fetchAboutPage();

        return () => controller.abort();
    }, []);

    if (isLoading) {
        return <PageLoading content="Loading content, please wait..." />;
    }

    if (errorMessage || !pageContent) {
        return (
            <main className="about-page">
                <p role="alert">
                    {errorMessage || "About page content is unavailable."}
                </p>
            </main>
        );
    }

    const sections = pageContent.sections ?? {};
    const galleryItems = sections.wellnessGallery?.items ?? [];
    const displayedExperts = featuredExperts.slice(0, 4);
    const teamSection = sections.teams;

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

                {teamSection && (
                    <section className="featured-experts section-padding padding-top-0">
                        <SectionOverview content={teamSection} />

                        {displayedExperts.length > 0 && (
                            <div className="container-fluid">
                                <div className="experts-grid">
                                    {displayedExperts.map((expert) => (
                                        <div
                                            className="experts-grid__column"
                                            key={expert.id}
                                        >
                                            <ExpertsCard content={expert} />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </section>
                )}
            </div>
        </main>
    );
};

export default About;

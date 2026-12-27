import "./Experts.scss";

import { useEffect, useState } from "react";

import { getExpertsByIds, getPageContent } from "../../services/api";

import SectionHeroImage from "../../components/ui/SectionHeroImage/SectionHeroImage";
import SectionOverview from "../../components/ui/SectionOverview/SectionOverview";
import ExpertsCard from "../../components/ui/ExpertsCard/ExpertsCard";
import PageLoading from "../../components/ui/PageLoading/PageLoading";

const Experts = () => {
    const [pageContent, setPageContent] = useState(null);
    const [expertProfiles, setExpertProfiles] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [errorMessage, setErrorMessage] = useState("");

    useEffect(() => {
        const controller = new AbortController();

        const fetchTeamPage = async () => {
            try {
                const data = await getPageContent("our-team", {
                    signal: controller.signal,
                });

                const sections = data?.sections ?? {};
                const expertIds = sections.experts?.expertIds ?? [];

                const experts = expertIds.length
                    ? await getExpertsByIds(expertIds)
                    : [];

                if (controller.signal.aborted) return;

                setPageContent(data);
                setExpertProfiles(experts);
            } catch (error) {
                if (error.name === "AbortError" || controller.signal.aborted) {
                    return;
                }

                console.error("Failed to fetch team page:", error);
                setErrorMessage("Unable to load our team.");
            } finally {
                if (!controller.signal.aborted) {
                    setIsLoading(false);
                }
            }
        };

        fetchTeamPage();

        return () => controller.abort();
    }, []);

    if (isLoading) {
        return <PageLoading content="Loading content, please wait..." />;
    }

    if (errorMessage || !pageContent) {
        return (
            <main className="experts-page">
                <p className="experts-page__status" role="alert">
                    {errorMessage || "Team page content is unavailable."}
                </p>
            </main>
        );
    }

    const sections = pageContent.sections ?? {};
    const expertSection = sections.experts;

    return (
        <main className="experts-page">
            <div className="page-container">
                {sections.hero && (
                    <SectionHeroImage content={sections.hero} />
                )}

                {expertSection && (
                    <SectionOverview content={expertSection} />
                )}

                <section className="experts-section section-padding padding-top-0">
                    <div className="container-fluid">
                        {expertProfiles.length > 0 ? (
                            <div className="experts-grid">
                                {expertProfiles.map((expert) => (
                                    <div
                                        className="experts-grid__column"
                                        key={expert.id}
                                    >
                                        <ExpertsCard content={expert} />
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p className="experts-section__empty">
                                Our team profiles will be available soon.
                            </p>
                        )}
                    </div>
                </section>
            </div>
        </main>
    );
};

export default Experts;

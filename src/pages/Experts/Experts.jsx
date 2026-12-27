
import "./Experts.scss";

import { useEffect, useState } from "react";

import SectionHeroImage from "../../components/ui/SectionHeroImage/SectionHeroImage";
import SectionOverview from "../../components/ui/SectionOverview/SectionOverview";
import ExpertsCard from "../../components/ui/ExpertsCard/ExpertsCard";
import PageLoading from "../../components/ui/PageLoading/PageLoading";

import { getPageContent } from "../../services/api";

const OurTeam = () => {
    const [pageExperts, setPageExperts] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let isActive = true;

        const fetchPageContent = async () => {
            try {
                const data = await getPageContent("our-team");

                if (isActive) {
                    setPageExperts(data);
                }
            } catch (err) {
                if (isActive) {
                    setError(err.message || "Unable to load our team.");
                }
            } finally {
                if (isActive) {
                    setLoading(false);
                }
            }
        };

        fetchPageContent();

        return () => {
            isActive = false;
        };
    }, []);

    if (loading) {
        const pageContent = "Loading content, please wait...";
        return (
            <PageLoading content={pageContent} />
        );
    }

    if (error) {
        return (
            <main className="experts-page">
                <p className="experts-page__status" role="alert">
                    {error}
                </p>
            </main>
        );
    }

    const sections = pageExperts?.sections;
    const profiles = sections?.experts?.profiles ?? [];

    return (
        <main className="experts-page">
            <div className="page-container">
                {sections?.hero && (
                    <SectionHeroImage content={sections.hero} />
                )}

                {sections?.experts && (
                    <SectionOverview content={sections.experts} />
                )}

                <section className="experts-section section-padding padding-top-0">
                    <div className="container-fluid">
                        {profiles.length ? (
                            <div className="experts-grid">
                                {profiles.map((expert) => (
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

export default OurTeam;

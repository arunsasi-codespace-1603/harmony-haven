
import "./Services.scss";

import { useEffect, useState } from "react";
import SectionOverview from "../../components/ui/SectionOverview/SectionOverview";
import { getPageContent } from "../../services/api";
import SectionHeroImage from "../../components/ui/SectionHeroImage/SectionHeroImage";
import ProgramsCard from "../../components/ui/ProgramCard/ProgramCard";
import VideoBanner from "../../components/sections/VideoBanner/VideoBanner";
import Booking from "../../components/sections/Booking/Booking";

const Services = () => {
    const [pageService, setPageService] = useState(null);
    const [error, setError] = useState("");

    useEffect(() => {
        let isMounted = true;

        const fetchPage = async () => {
            try {
                const page = await getPageContent("services");

                if (isMounted) {
                    setPageService(page);
                    setError("");
                }
            } catch (error) {
                if (isMounted) {
                    setError("Unable to load the services page.");
                    console.error("Failed to fetch services page:", error);
                }
            }
        };

        fetchPage();

        return () => {
            isMounted = false;
        };
    }, []);

    if (error) {
        return (
            <div className="page-container">
                <p role="alert">{error}</p>
            </div>
        );
    }

    if (!pageService) {
        return (
            <div className="page-container" aria-live="polite">
                <p>Loading services...</p>
            </div>
        );
    }

    const sections = pageService?.sections ?? {};
    const overviewContent = sections.overview ?? {};
    const servicesContent = sections.resources ?? {};
    const videoContent = sections.videoBanner ?? {};
    const serviceList = Array.isArray(servicesContent.items)
        ? servicesContent.items
        : [];
    console.log("Service list:", sections.hero);
    return (
        <main className="page-container">

            <SectionHeroImage content={sections.hero} />
            <SectionOverview content={overviewContent} />
            <section className="mental-health-resources  section-padding">
                <div className="container-fluid">
                    <div className="mental-health-resources__grid">
                        {serviceList.map((service, index) => (
                            <ProgramsCard
                                key={service.id}
                                content={service}
                                number={index + 1}
                            />
                        ))}
                    </div>
                </div>
            </section>
            <VideoBanner content={videoContent} />
            <Booking />
        </main>
    );
};

export default Services;

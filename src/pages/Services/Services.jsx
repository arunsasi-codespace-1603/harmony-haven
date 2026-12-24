
import "./Services.scss";

import { useEffect, useState } from "react";

import { getPageContent } from "../../services/api";

import SectionOverview from "../../components/ui/SectionOverview/SectionOverview";
import SectionHeroImage from "../../components/ui/SectionHeroImage/SectionHeroImage";
import ProgramCard from "../../components/ui/ProgramCard/ProgramCard";
import VideoBanner from "../../components/sections/VideoBanner/VideoBanner";
import Booking from "../../components/sections/Booking/Booking";
import PageLoading from "../../components/ui/PageLoading/PageLoading";

const Services = () => {
    const [pageService, setPageService] = useState(null);
    const [error, setError] = useState("");

    useEffect(() => {
        const controller = new AbortController();

        const fetchServicesPage = async () => {
            try {
                const data = await getPageContent("services", {
                    signal: controller.signal,
                });

                setPageService(data);
            } catch (error) {
                if (error.name === "AbortError") return;

                console.error("Failed to fetch services page:", error);
                setError("Unable to load the services page. Please try again.");
            }
        };

        fetchServicesPage();

        return () => controller.abort();
    }, []);

    if (error) {
        return (
            <main className="page-container">
                <p role="alert">{error}</p>
            </main>
        );
    }

    if (!pageService) {
        const pageContent = "Loading content, please wait...";
        return (
            <PageLoading content={pageContent} />
        );
    }

    const sections = pageService.sections ?? {};

    const {
        hero,
        overview,
        resources,
        videoBanner,
    } = sections;

    const services = Array.isArray(resources?.items)
        ? resources.items
        : [];

    return (
        <main className="page-container">
            {hero && (
                <SectionHeroImage content={hero} />
            )}

            {overview && (
                <SectionOverview content={overview} />
            )}

            {services.length > 0 && (
                <section
                    id={resources.id ?? "our-services"}
                    className="mental-health-resources section-padding"
                    aria-label={resources.tagline ?? "Our services"}
                >
                    <div className="container-fluid">
                        <div className="mental-health-resources__grid">
                            {services.map((service, index) => (
                                <ProgramCard
                                    key={service.id ?? index}
                                    content={service}
                                    number={index + 1}
                                />
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {videoBanner && videoBanner.isActive !== false && (
                <VideoBanner content={videoBanner} />
            )}

            <Booking />
        </main>
    );
};

export default Services;

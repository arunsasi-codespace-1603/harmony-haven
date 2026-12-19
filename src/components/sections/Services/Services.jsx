
import "./Services.scss";

import { useEffect, useState } from "react";
import { getServiceSectionContent } from "../../../services/api";

import ServicesCard from "../../ui/ServiceCard/ServiceCard";
import TagLine from "../../ui/TagLine/TagLine";

const Services = () => {
    const [servicePage, setServicePage] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [serverError, setServerError] = useState("");

    useEffect(() => {
        let isMounted = true;

        const fetchServiceContent = async () => {
            try {
                const data = await getServiceSectionContent();

                if (isMounted) {
                    setServicePage(data);
                }
            } catch (error) {
                console.error("Error fetching service section:", error);

                if (isMounted) {
                    setServerError("Unable to load services. Please try again later.");
                }
            } finally {
                if (isMounted) {
                    setIsLoading(false);
                }
            }
        };

        fetchServiceContent();

        return () => {
            isMounted = false;
        };
    }, []);

    if (isLoading) {
        return (
            <section className="services-section" aria-busy="true">
                <div className="container-fluid">
                    <p role="status">Loading services...</p>
                </div>
            </section>
        );
    }

    if (serverError) {
        return (
            <section className="services-section">
                <div className="container-fluid">
                    <p role="alert">{serverError}</p>
                </div>
            </section>
        );
    }

    if (!servicePage || typeof servicePage !== "object") {
        return null;
    }

    const {
        mainTag,
        mainTitle,
        sectionDescription,
        sectionImage,
        services = [],
    } = servicePage;

    const validServices = Array.isArray(services) ? services : [];

    return (
        <section className="services-section">
            <div className="container-fluid">
                <div className="services-section__layout">
                    <div className="services-section__intro">
                        {mainTag && <TagLine message={mainTag} />}

                        {mainTitle && (
                            <h2 className="services-section__title">
                                {mainTitle}
                            </h2>
                        )}

                        {sectionDescription && (
                            <p className="services-section__desc">
                                {sectionDescription}
                            </p>
                        )}

                        {sectionImage && (
                            <div className="services-section__image">
                                <img
                                    src={sectionImage}
                                    alt="Mental wellness and compassionate support"
                                    loading="lazy"
                                />
                            </div>
                        )}
                    </div>

                    {validServices.length > 0 && (
                        <div className="services-section__grid">
                            {validServices.map((service) => (
                                <ServicesCard
                                    key={service.id}
                                    content={service}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default Services;

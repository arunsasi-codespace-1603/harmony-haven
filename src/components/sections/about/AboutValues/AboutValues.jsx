
import "./AboutValues.scss";
import TagLine from "../../../ui/TagLine/TagLine";

import ServiceCard from "../../../../components/ui/ServiceCard/ServiceCard";

const AboutValues = ({ content }) => {
    const coreValues = Array.isArray(content?.items)
        ? content.items
        : [];
    if (!content) return null;

    return (
        <section className="about-values  section-padding">
            <div className="container-fluid">
                <div className="about-values__layout">


                    <div className="about-values__content">
                        <div className="about-values__intro">
                            <TagLine message={content.tagline} />

                            {content.tagline && (
                                <h1 className="about-values__title">
                                    {content.title}
                                </h1>
                            )}

                            {content.description && (
                                <p className="about-values__description">
                                    {content.description}
                                </p>
                            )}
                        </div>

                        {content.image && (
                            <div className="about-values__media">
                                <img
                                    src={content.image}
                                    alt={content.imageAlt || content.title || "About our values"}
                                    className="about-values__image"
                                    loading="lazy"
                                />
                            </div>
                        )}
                    </div>

                    {coreValues.length > 0 && (
                        <div className="about-values__values">
                            {coreValues.map((value) => (
                                <ServiceCard
                                    key={value.id}
                                    content={value} />
                            ))}
                        </div>

                    )}


                </div>
            </div>
        </section>
    );
};

export default AboutValues;

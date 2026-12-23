
import "./AboutValues.scss";
import TagLine from "../../../ui/TagLine/TagLine";

import ServiceCard from "../../../../components/ui/ServiceCard/ServiceCard";

const AboutValues = ({ content }) => {

    if (!content) return null;
    const { eyebrow, tagline, description, image, imageAlt, items } = content;
    const coreValues = Array.isArray(content?.items)
        ? content.items
        : [];
    return (
        <section className="about-values  section-padding">
            <div className="container-fluid">
                <div className="about-values__layout">


                    <div className="about-values__content">
                        <div className="about-values__intro">
                            {eyebrow && (
                                <TagLine message={eyebrow} />
                            )}

                            {tagline && (
                                <h1 className="about-values__title">
                                    {tagline}
                                </h1>
                            )}

                            {description && (
                                <p className="about-values__description">
                                    {description}
                                </p>
                            )}
                        </div>

                        {image && (
                            <div className="about-values__media">
                                <img
                                    src={image}
                                    alt={imageAlt || "About our values"}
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

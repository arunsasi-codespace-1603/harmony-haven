
import "./Services.scss";

import ServicesCard from "../../ui/ServiceCard/ServiceCard";
import TagLine from "../../ui/TagLine/TagLine";

const Services = ({ content }) => {
    if (!content) return null;
    console.log(content)
    const {
        eyebrow,
        heading,
        description,
        image,
        items = [],
    } = content;
    { console.log(items) }
    return (
        <section
            className="services-section section-padding padding-top-0"
            aria-labelledby="services-section-title"
        >
            <div className="container-fluid">
                <div className="services-section__layout">

                    <div className="services-section__intro">
                        {eyebrow && (
                            <TagLine message={eyebrow} />
                        )}

                        {heading && (
                            <h2
                                id="services-section-title"
                                className="main-title"
                            >
                                {heading}
                            </h2>
                        )}

                        {description && (
                            <p className="services-section__desc">
                                {description}
                            </p>
                        )}

                        {image && (
                            <div className="services-section__image">
                                <img
                                    src={image}
                                    alt={heading || ""}
                                    loading="lazy"
                                />
                            </div>
                        )}
                    </div>

                    {items.length > 0 && (
                        <div className="services-section__grid">
                            {items.map((item) => (
                                <ServicesCard
                                    key={item.id}
                                    content={item}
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

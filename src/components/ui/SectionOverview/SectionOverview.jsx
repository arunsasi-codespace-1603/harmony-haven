
import "./SectionOverview.scss";
import TagLine from "../TagLine/TagLine";

const SectionOverview = ({ content }) => {
    if (!content) return null;

    const {
        eyebrow,
        tagline,
        heading,
        description,
    } = content;

    const descriptions = Array.isArray(description)
        ? description
        : description
            ? [description]
            : [];

    return (
        <section
            className="section-overview section-padding"
            aria-labelledby="section-overview-title"
        >
            <div className="container-fluid">
                <div className="section-overview__container">
                    <div className="section-overview__layout">
                        <div className="section-overview__block">
                            {eyebrow && (
                                <TagLine message={eyebrow} />
                            )}

                            {tagline && (
                                <h2 className="main-title">
                                    {tagline}
                                </h2>
                            )}
                        </div>

                        <div className="section-overview__content">
                            {heading && (
                                <h3
                                    id="section-overview-title"
                                    className="section-overview__title"
                                >
                                    {heading}
                                </h3>
                            )}

                            {descriptions.length > 0 && (
                                <div className="section-overview__description">
                                    {descriptions.map((paragraph, index) => (
                                        <p key={`${index}-${paragraph}`}>
                                            {paragraph}
                                        </p>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default SectionOverview;

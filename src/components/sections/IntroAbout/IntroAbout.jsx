
import "./IntroAbout.scss";

import TagLine from "../../ui/TagLine/TagLine";

const IntroAbout = ({ content }) => {
    if (!content) return null;

    const {
        eyebrow,
        tagline,
        heading,
        description = [],
    } = content;

    return (
        <section className="section-heading section-padding">
            <div className="container-fluid">
                <div className="section-heading__container">

                    <div className="section-heading__caption">
                        {eyebrow && (
                            <TagLine message={eyebrow} />
                        )}

                        {tagline && (
                            <h2 className="main-title">
                                {tagline}
                            </h2>
                        )}
                    </div>

                    <div className="section-heading__content">
                        <div className="intro-about__content">
                            {heading && (
                                <h3 className="intro-about__title">
                                    {heading}
                                </h3>
                            )}

                            {description.map((paragraph, index) => (
                                <p
                                    key={`${index}-${paragraph}`}
                                    className="intro-about__desc"
                                >
                                    {paragraph}
                                </p>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default IntroAbout;

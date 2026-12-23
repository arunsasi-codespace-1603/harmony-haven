import "./AboutOverView.scss";
import TagLine from "../../../ui/TagLine/TagLine";
const AboutOverView = ({ content }) => {
    if (!content) return null;
    const {
        tagLine,
        title,
        sectionTitle,
        sectionDescription
    } = content;

    return (
        <section className="about-overview  section-padding">
            <div className="container-fluid">
                <div className="about-overview__container">
                    <div className="about-overview__layout">

                        <div className="about-overview__block">
                            {tagLine && (
                                <TagLine message={tagLine} />
                            )}

                            {title && (
                                <h2 className="main-title">
                                    {title}
                                </h2>
                            )}
                        </div>

                        <div className="about-overview__content">
                            {sectionTitle && (
                                <h3 className="about-overview__title">
                                    {sectionTitle}
                                </h3>
                            )}

                            {sectionDescription && (
                                <div className="about-overview__description">
                                    <p>{sectionDescription}</p>
                                </div>
                            )}
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutOverView;
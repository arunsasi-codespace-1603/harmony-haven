
import "./SectionOverview.scss";
import TagLine from "../TagLine/TagLine";

const SectionOverview = ({ content }) => {
    if (!content) return null;

    const {
        tagLine,
        title,
        sectionTitle,
        sectionDescription
    } = content;

    return (
        <section className="section-overview section-padding">
            <div className="container-fluid">
                <div className="section-overview__container">
                    <div className="section-overview__layout">

                        <div className="section-overview__block">
                            {tagLine && (
                                <TagLine message={tagLine} />
                            )}

                            {title && (
                                <h2 className="main-title">
                                    {title}
                                </h2>
                            )}
                        </div>

                        <div className="section-overview__content">
                            {sectionTitle && (
                                <h3 className="section-overview__title">
                                    {sectionTitle}
                                </h3>
                            )}

                            {sectionDescription && (
                                <div className="section-overview__description">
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

export default SectionOverview;

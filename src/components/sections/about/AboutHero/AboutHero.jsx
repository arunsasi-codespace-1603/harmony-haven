
import "./AboutHero.scss";

const AboutHero = ({ content }) => {
    if (!content?.image) return null;

    const { image, imageAlt } = content;

    return (
        <section className="about-hero" aria-label="About us">
            <div className="container-fluid">
                <div className="about-hero__image">
                    <img
                        src={image}
                        alt={imageAlt || ""}
                        loading="eager"
                        fetchPriority="high"
                    />
                </div>
            </div>
        </section>
    );
};

export default AboutHero;

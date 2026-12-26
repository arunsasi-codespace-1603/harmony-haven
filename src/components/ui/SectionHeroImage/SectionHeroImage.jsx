import "./SectionHeroImage.scss";

const SectionHeroImage = ({ content }) => {
    if (!content) return null;
    const {
        image,
        imageAlt,
        eyebrow
    } = content;
    return (
        <section className="section-hero-image">
            <div className="container-fluid">
                <div className="section-hero-image__image">
                    <img
                        src={image}
                        alt={imageAlt || eyebrow}
                        loading="lazy" />
                    {/* <div className="section-hero-image__page">
                        <h2 className="section-hero-image__caption">
                            About
                        </h2>
                    </div> */}
                </div>
            </div>
        </section>
    )
}
export default SectionHeroImage;
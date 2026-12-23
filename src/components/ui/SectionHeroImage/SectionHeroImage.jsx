import "./SectionHeroImage.scss";

const SectionHeroImage = ({ content }) => {
    if (!content) return null;
    const {
        image,
        imageAlt,
        eyebrow,
        tagline,
        description
    } = content;

    console.log(content)
    return (
        <section className="section-hero-image">
            <div className="container-fluid">
                <div className="section-hero-image__image">
                    <img
                        src={image}
                        alt={imageAlt || eyebrow}
                        loading="lazy" />
                </div>
            </div>
        </section>
    )
}
export default SectionHeroImage;
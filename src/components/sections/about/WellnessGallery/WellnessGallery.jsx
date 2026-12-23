import "./WellnessGallery.scss";

const WellnessGallery = ({ content }) => {
    if (!content) return null;
    const images = content.slice(0, 4);
    return (
        <section className="wellness  section-padding">
            <div className="container-fluid">
                <div className="wellness-gallery">
                    {images.map((image) => (
                        <div
                            key={image.id}
                            className="wellness-gallery__item">
                            <img
                                src={image.image}
                                alt={image.imageAlt}
                                loading="lazy" />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
export default WellnessGallery;
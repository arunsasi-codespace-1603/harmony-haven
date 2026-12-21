import "./AboutHero.scss";

const AboutHero = ({ content }) => {
    if (!content) return null;
    console.log(content)
    return (
        <section className="about-hero">
            <div className="container-fluid">
                <div className="about-hero__image">
                    <img
                        src={content.imageUrl}
                        alt={content.id}
                        loading="lazy" />
                </div>
            </div>
        </section>
    );
}
export default AboutHero;
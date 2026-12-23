
import "./ServiceInformation.scss";

const ServiceInformation = ({ content }) => {
    const experiences = content?.experiences ?? [];

    if (experiences.length === 0) return null;

    return (
        <section className="service-information section-padding">
            <div className="container-fluid">
                <div className="service-information__layout">
                    <div className="service-information__main">
                        <section className="service-information__section">
                            <h2 className="service-information__heading">
                                {content.title || "What You’ll Experience"}
                            </h2>

                            <div className="service-information__experiences">
                                {experiences.map(({ id, title, description }) => (
                                    <article
                                        className="service-information__experience"
                                        key={id}
                                    >
                                        <h3>{title}</h3>
                                        {description && <p>{description}</p>}
                                    </article>
                                ))}
                            </div>
                        </section>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ServiceInformation;

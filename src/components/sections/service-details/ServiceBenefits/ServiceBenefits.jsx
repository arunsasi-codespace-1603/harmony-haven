import "./ServiceBenefits.scss";
import * as LucideIcons from "lucide-react";
import TagLine from "../../../ui/TagLine/TagLine";

const ServiceBenefits = ({ content }) => {
    if (!content) return null;

    const {
        tagLine,
        title,
        description,
        imageUrl,
        imageAlt,
        items = [],
    } = content;

    const getIcon = (iconName) => {
        return (
            LucideIcons[iconName] ||
            LucideIcons.CheckCircle2
        );
    };

    return (
        <section className="service-benefits section-padding">
            <div className="container-fluid">
                <div className="service-benefits__layout">
                    <div className="service-benefits__content">
                        {tagLine && <TagLine message={tagLine} />}

                        {title && (
                            <h2 className="service-benefits__title">
                                {title}
                            </h2>
                        )}

                        {description && (
                            <p className="service-benefits__description">
                                {description}
                            </p>
                        )}

                        {items.length > 0 && (
                            <ul className="benefits-list">
                                {items.map((item) => {
                                    const Icon = getIcon(item.icon);

                                    return (
                                        <li
                                            key={item.id}
                                            className="benefits-list__item"
                                        >
                                            <div className="benefits-list__icon">
                                                <Icon
                                                    size={20}
                                                    strokeWidth={1.8}
                                                    aria-hidden="true"
                                                />
                                            </div>

                                            <div className="benefits-list__label">
                                                {item.title}
                                            </div>
                                        </li>
                                    );
                                })}
                            </ul>
                        )}
                    </div>

                    {imageUrl && (
                        <div className="service-benefits__media">
                            <img
                                className="service-benefits__image"
                                src={imageUrl}
                                alt={imageAlt || title || "Service benefits"}
                                loading="lazy"
                            />
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default ServiceBenefits;
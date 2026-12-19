
import "./ProgramCard.scss";

const ProgramCard = ({ content, number }) => {
    if (!content) return null;

    const {
        image,
        title,
        description,
    } = content;

    return (
        <article className="program-card">
            {number != null && (
                <span className="program-card__number">
                    {String(number).padStart(2, "0")}
                </span>
            )}

            {image && (
                <div className="program-card__image">
                    <img
                        src={image}
                        alt={title || "Mental wellness program"}
                        loading="lazy"
                    />
                </div>
            )}

            <div className="program-card__content">
                {title && (
                    <h3 className="program-card__title">
                        {title}
                    </h3>
                )}

                {description && (
                    <p className="program-card__desc">
                        {description}
                    </p>
                )}
            </div>
        </article>
    );
};

export default ProgramCard;

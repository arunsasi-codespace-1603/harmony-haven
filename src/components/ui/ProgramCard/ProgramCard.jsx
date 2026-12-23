
import "./ProgramCard.scss";
import { Link } from "react-router";

const ProgramCard = ({ content, number }) => {
    if (!content) return null;

    const {
        // image,
        // title,
        // description,
        title,
        description,
        image,
        imageAlt,
        path,
        pathText

    } = content;
    console.log(path)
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
                        alt={title || imageAlt || "Mental wellness program"}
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
                {path && (
                    <div className="program-card__link">
                        <Link
                            to={path}
                            className="link-hover-line"
                        >
                            {pathText}
                        </Link>
                    </div>
                )}
            </div>
        </article>
    );
};

export default ProgramCard;

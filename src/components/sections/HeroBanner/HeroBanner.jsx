import "./HeroBanner.scss";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router";

const HeroBanner = ({ content, position }) => {
    if (!content) return null;

    const {
        title,
        subtitle,
        image,
        buttonText,
        buttonLink,
    } = content;

    return (
        <section className={`hero-banner ${position}`}>
            <div className="container-fluid">
                <div className="hero-banner__container">
                    <div className="hero-banner__content">
                        {title && (
                            <h2 className="hero-banner__title">
                                {title}
                            </h2>
                        )}

                        {subtitle && (
                            <p className="hero-banner__description">
                                {subtitle}
                            </p>
                        )}

                        {buttonText && buttonLink && (
                            <Link
                                to={buttonLink}
                                className="button-base"
                            >
                                <span className="button-base__text">
                                    {buttonText}
                                </span>

                                <span className="button-base__icon">
                                    <ArrowRight
                                        size={18}
                                        aria-hidden="true"
                                    />
                                </span>
                            </Link>
                        )}
                    </div>
                </div>
            </div>

            {image && (
                <div className="hero-banner__image">
                    <img src={image} alt="" loading="lazy" />
                </div>
            )}
        </section>
    );
};

export default HeroBanner;
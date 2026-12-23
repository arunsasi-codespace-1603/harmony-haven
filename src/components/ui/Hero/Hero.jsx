
import { ArrowRight, Heart } from "lucide-react";
import { Link } from "react-router";
import "./Hero.scss";

const Hero = ({ content }) => {
    if (!content) return null;

    const {
        image,
        imageAlt,
        heading,
        description,
        cta,
        members,
        officialPartners,
        featureMedia,
    } = content;

    const avatars = members?.avatars ?? [];
    const partners = officialPartners?.items ?? [];
    const featureCard = featureMedia?.card;

    return (
        <section className="hero-area">
            <div className="container-fluid">
                <div className="hero-area__container">
                    <div className="hero-area__content">
                        <div className="hero-area__main">

                            {/* Community members */}
                            {members && (
                                <div className="members">
                                    {avatars.length > 0 && (
                                        <div className="members__group">
                                            {avatars.map((avatar) => (
                                                <div
                                                    key={avatar.id}
                                                    className="members__avatar"
                                                >
                                                    <img
                                                        src={avatar.image}
                                                        alt={avatar.alt || ""}
                                                        loading="lazy"
                                                    />
                                                </div>
                                            ))}
                                        </div>
                                    )}

                                    {members.description && (
                                        <p className="members__desc">
                                            {members.description}
                                        </p>
                                    )}
                                </div>
                            )}

                            {/* Hero heading */}
                            {heading && (
                                <h1 className="hero-area__header">
                                    {heading}
                                </h1>
                            )}

                            {description && (
                                <p className="hero-area__info">
                                    {description}
                                </p>
                            )}

                            {/* Primary CTA */}
                            {cta?.label && cta?.path && (
                                <Link
                                    to={cta.path}
                                    className="button-default"
                                >
                                    <span className="button-default__label">
                                        {cta.label}
                                    </span>

                                    <span className="button-default__icon">
                                        <ArrowRight
                                            size={22}
                                            aria-hidden="true"
                                        />
                                    </span>
                                </Link>
                            )}
                        </div>

                        {/* Official partners */}
                        {officialPartners && (
                            <div className="partners">
                                {officialPartners.heading && (
                                    <h2 className="partners__title">
                                        {officialPartners.heading}
                                    </h2>
                                )}

                                {partners.length > 0 && (
                                    <div className="partners-list">
                                        {partners.map((partner) => (
                                            <div
                                                key={partner.id}
                                                className="partners-list__grid"
                                            >
                                                <div className="partners-list__image">
                                                    <img
                                                        src={partner.logo}
                                                        alt={partner.logoAlt || `${partner.name} logo`}
                                                        loading="lazy"
                                                    />
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}
                    </div>

                    {/* Feature media */}
                    {featureMedia?.backgroundImage && (
                        <div className="hero-image">
                            <div className="hero-image__gallery">
                                <img
                                    src={featureMedia.backgroundImage}
                                    alt={featureMedia.backgroundImageAlt || ""}
                                    fetchPriority="high"
                                />

                                {featureCard && (
                                    <div className="hero-image__overlay">
                                        <div className="team">
                                            <div className="team__icon">
                                                <Heart
                                                    size={24}
                                                    aria-hidden="true"
                                                />
                                            </div>

                                            {featureCard.title && (
                                                <h2 className="team__title">
                                                    {featureCard.title}
                                                </h2>
                                            )}

                                            {featureCard.description && (
                                                <p className="team__text">
                                                    {featureCard.description}
                                                </p>
                                            )}

                                            {featureCard.cta?.label &&
                                                featureCard.cta?.path && (
                                                    <div className="team__link">
                                                        <Link
                                                            to={featureCard.cta.path}
                                                            className="link-hover"
                                                        >
                                                            {featureCard.cta.label}
                                                        </Link>
                                                    </div>
                                                )}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default Hero;

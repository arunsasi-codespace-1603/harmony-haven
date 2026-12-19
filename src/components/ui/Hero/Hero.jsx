import "./Hero.scss";
import * as LucideIcons from "lucide-react";

import { useEffect, useState } from "react";
import { Link } from "react-router";

import { getHeroData } from "../../../services/api";

const allowedIcons = {
    Heart: LucideIcons.Heart,
    Users: LucideIcons.Users,
    HandHeart: LucideIcons.HandHeart,
};

const Hero = () => {
    const [heroData, setHeroData] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let isMounted = true;

        const fetchHeroContent = async () => {
            try {
                const response = await getHeroData();

                if (!isMounted) return;

                if (!response || typeof response !== "object") {
                    throw new Error("Invalid hero response");
                }

                setHeroData(response);
            } catch {
                if (isMounted) {
                    setError(
                        "Unable to load the hero content. Please try again later."
                    );
                }
            } finally {
                if (isMounted) {
                    setIsLoading(false);
                }
            }
        };

        fetchHeroContent();

        return () => {
            isMounted = false;
        };
    }, []);

    if (isLoading) {
        return (
            <section className="hero-area" aria-busy="true">
                <div className="container-fluid">
                    <p role="status">Loading hero content...</p>
                </div>
            </section>
        );
    }

    if (error) {
        return (
            <section className="hero-area">
                <div className="container-fluid">
                    <p role="alert">{error}</p>
                </div>
            </section>
        );
    }

    if (!heroData) {
        return null;
    }

    const members = heroData.members;
    const heroContent = heroData.heroContent;
    const officialPartners = heroData.officialPartners;
    const featureMediaBlock = heroData.featureMedia;

    const avatars = Array.isArray(members?.avatar)
        ? members.avatar.filter(
            (avatar) => avatar && typeof avatar.src === "string" && avatar.src
        )
        : [];

    const partnersList = Array.isArray(officialPartners?.partners)
        ? officialPartners.partners.filter(
            (partner) =>
                partner &&
                typeof partner.logo === "string" &&
                partner.logo
        )
        : [];

    const Icon =
        allowedIcons[featureMediaBlock?.cardIcon] || LucideIcons.Heart;

    const cta = heroContent?.ctaButton;

    const hasCta = Boolean(
        cta?.label &&
        typeof cta.label === "string" &&
        cta?.link &&
        typeof cta.link === "string"
    );

    const hasCardLink = Boolean(
        featureMediaBlock?.cardLinkUrl &&
        typeof featureMediaBlock.cardLinkUrl === "string" &&
        featureMediaBlock?.cardLinkText &&
        typeof featureMediaBlock.cardLinkText === "string"
    );

    const hasFeatureImage =
        typeof featureMediaBlock?.backgroundImage === "string" &&
        featureMediaBlock.backgroundImage.trim() !== "";

    return (
        <section className="hero-area">
            <div className="container-fluid">
                <div className="hero-area__container">
                    <div className="hero-area__content">
                        <div className="hero-area__main">
                            {members && (
                                <div className="members">
                                    {avatars.length > 0 && (
                                        <div className="members__group">
                                            {avatars.map((avatar, index) => (
                                                <div
                                                    key={
                                                        avatar.id ??
                                                        avatar.src ??
                                                        index
                                                    }
                                                    className="members__avatar"
                                                >
                                                    <img
                                                        src={avatar.src}
                                                        alt={avatar.alt || ""}
                                                        loading="lazy"
                                                    />
                                                </div>
                                            ))}
                                        </div>
                                    )}

                                    {members.description && (
                                        <div className="members__desc">
                                            {members.description}
                                        </div>
                                    )}
                                </div>
                            )}

                            {heroContent?.heading && (
                                <h1 className="hero-area__header">
                                    <span className="d-block">
                                        {heroContent.heading}
                                    </span>
                                </h1>
                            )}

                            {heroContent?.subheading && (
                                <div className="hero-area__info">
                                    {heroContent.subheading}
                                </div>
                            )}

                            {hasCta && (
                                <Link
                                    to={cta.link}
                                    className="button-default"
                                >
                                    <span className="button-default__label">
                                        {cta.label}
                                    </span>

                                    <span className="button-default__icon">
                                        <LucideIcons.ArrowRight
                                            size={18}
                                            aria-hidden="true"
                                        />
                                    </span>
                                </Link>
                            )}
                        </div>

                        {partnersList.length > 0 && (
                            <div className="partners">
                                {officialPartners?.partnersHeading && (
                                    <h2 className="partners__title">
                                        {officialPartners.partnersHeading}
                                    </h2>
                                )}

                                <div className="partners-list">
                                    {partnersList.map((partner, index) => (
                                        <div
                                            key={
                                                partner.id ??
                                                partner.logo ??
                                                index
                                            }
                                            className="partners-list__grid"
                                        >
                                            <div className="partners-list__image">
                                                <img
                                                    src={partner.logo}
                                                    alt={partner.name || ""}
                                                    loading="lazy"
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    {hasFeatureImage && (
                        <div className="hero-image">
                            <div className="hero-image__gallery">
                                <img
                                    src={featureMediaBlock.backgroundImage}
                                    alt={featureMediaBlock.imageAlt || ""}
                                    fetchPriority="high"
                                />

                                {featureMediaBlock.cardTitle && (
                                    <div className="hero-image__overlay">
                                        <div className="team">
                                            <div className="team__icon">
                                                <Icon
                                                    size={24}
                                                    strokeWidth={1.8}
                                                    aria-hidden="true"
                                                />
                                            </div>

                                            <h2 className="team__title">
                                                {featureMediaBlock.cardTitle}
                                            </h2>

                                            {featureMediaBlock.cardDescription && (
                                                <p className="team__text">
                                                    {featureMediaBlock.cardDescription}
                                                </p>
                                            )}

                                            {hasCardLink && (
                                                <div className="team__link">
                                                    <Link
                                                        to={
                                                            featureMediaBlock.cardLinkUrl
                                                        }
                                                        className="link-hover"
                                                    >
                                                        {
                                                            featureMediaBlock.cardLinkText
                                                        }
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

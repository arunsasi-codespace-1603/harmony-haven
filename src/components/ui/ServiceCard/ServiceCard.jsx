
import "./ServiceCard.scss";

import * as LucideIcons from "lucide-react";
import { Link } from "react-router";

const ALLOWED_ICONS = {
    HandHeart: LucideIcons.HandHeart,
    UsersRound: LucideIcons.UsersRound,
    MessageCircle: LucideIcons.MessageCircle,
    Stethoscope: LucideIcons.Stethoscope,
};

const DEFAULT_ICON = LucideIcons.Heart;

const ServicesCard = ({ content }) => {
    if (!content) return null;

    const {
        icon,
        subTitle,
        title,
        description,
        path,
        pathText = "More Details",
    } = content;

    const Icon = ALLOWED_ICONS[icon] || DEFAULT_ICON;

    return (
        <article className="service-item">
            <div className="service-item__heading">
                <div className="service-item__icon" aria-hidden="true">
                    <Icon size={24} strokeWidth={1.6} />
                </div>

                <div className="service-item__content">
                    {subTitle && (
                        <p className="service-item__subtitle">
                            {subTitle}
                        </p>
                    )}

                    {title && (
                        <h3 className="service-item__title">
                            {title}
                        </h3>
                    )}
                </div>
            </div>

            {description && (
                <p className="service-item__desc">
                    {description}
                </p>
            )}

            {path && (
                <Link to={path} className="link-hover service-item__link">
                    {pathText}
                </Link>
            )}
        </article>
    );
};

export default ServicesCard;

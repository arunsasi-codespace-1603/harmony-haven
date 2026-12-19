import "./Footer.scss";
import { ChevronRight } from "lucide-react";

import { useEffect, useState } from "react";
import { Link } from "react-router";
import { getFooterMenus } from "../../../services/api";

const Footer = () => {
    const [footerMenus, setFooterMenus] = useState([]);
    const [activeAccordion, setActiveAccordion] = useState(null);

    const handleAccordion = (blockName) => {
        setActiveAccordion((prev) =>
            prev === blockName ? null : blockName
        );
    };

    useEffect(() => {
        let isMounted = true;

        const fetchFooterMenu = async () => {
            try {
                const response = await getFooterMenus();

                if (isMounted) {
                    setFooterMenus(
                        Array.isArray(response) ? response : []
                    );
                }
            } catch (error) {
                console.error("Failed to fetch footer menus:", error);
            }
        };

        fetchFooterMenu();

        return () => {
            isMounted = false;
        };
    }, []);

    return (
        <footer className="footer">
            <div className="container-fluid">
                <div className="footer__container">
                    <div className="footer__grid">
                        {footerMenus.map((menu) =>
                            menu.type === "brand" ? (
                                <div
                                    key={menu.id}
                                    className={`footer__column  footer-band`}
                                >
                                    <div className="brand-info">
                                        {menu.logo && (
                                            <div className="brand-info__logo">
                                                <img
                                                    src={menu.logo}
                                                    alt={`${menu.label || "Brand"} logo`}
                                                    loading="lazy"
                                                />
                                            </div>
                                        )}

                                        {menu.label && (
                                            <div className="brand-info__label">
                                                {menu.label}
                                            </div>
                                        )}

                                        {menu.description && (
                                            <p className="brand-info__text">
                                                {menu.description}
                                            </p>
                                        )}


                                    </div>
                                </div>
                            ) : (
                                <div
                                    key={menu.id}
                                    className={`footer__column footer-menu`}
                                >
                                    <div
                                        className={`accordion-block ${activeAccordion === menu.slug
                                            ? "active"
                                            : ""
                                            }`}
                                    >
                                        <button
                                            type="button"
                                            className="accordion-block__header accordion-block-mobile"
                                            onClick={() =>
                                                handleAccordion(menu.slug)
                                            }
                                            aria-expanded={
                                                activeAccordion === menu.slug
                                            }
                                            aria-controls={`footer-menu-${menu.id}`}
                                        >
                                            <span className="label">
                                                {menu.label}
                                            </span>

                                            <span
                                                className="icon"
                                                aria-hidden="true"
                                            >
                                                <ChevronRight size={22} />
                                            </span>
                                        </button>

                                        <div className="accordion-block__header accordion-block-desktop">
                                            <div className="label">
                                                {menu.label}
                                            </div>
                                        </div>

                                        <div
                                            id={`footer-menu-${menu.id}`}
                                            className="accordion-block__body"
                                        >
                                            <ul className="footer-menu">
                                                {(Array.isArray(menu.links)
                                                    ? menu.links
                                                    : []
                                                ).map((link) => (
                                                    <li
                                                        key={link.id}
                                                        className="footer-menu__item"
                                                    >
                                                        <a
                                                            href={link.path || "#"}
                                                            className="link-hover-line"
                                                        >
                                                            {link.label}
                                                        </a>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            )
                        )}
                    </div>
                </div>
            </div>

            <div className="copy-right">
                <div className="container-fluid">
                    <div className="copy-right__container">
                        <div className="copy-right__left">
                            &copy; {new Date().getFullYear()} All rights reserved.
                        </div>
                        <div className="copy-right__right">
                            <Link to="/"
                                className="link-hover-line">
                                Privacy & policy
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

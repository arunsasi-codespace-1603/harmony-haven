
import "./Footer.scss";

import { useEffect, useState } from "react";
import { Link } from "react-router";
import { ChevronRight } from "lucide-react";

import { getFooter } from "../../../services/api";

const Footer = () => {
    const [footer, setFooter] = useState(null);
    const [activeAccordion, setActiveAccordion] = useState(null);

    useEffect(() => {
        let isMounted = true;

        const fetchFooter = async () => {
            try {
                const data = await getFooter();

                if (isMounted) {
                    setFooter(data);
                }
            } catch (error) {
                console.error("Failed to fetch footer:", error);
            }
        };

        fetchFooter();

        return () => {
            isMounted = false;
        };
    }, []);

    const handleAccordion = (slug) => {
        setActiveAccordion((current) =>
            current === slug ? null : slug
        );
    };

    const {
        brand,
        menus = [],
        contact,
        copyright,
    } = footer || {};

    return (
        <footer className="footer">
            <div className="container-fluid">
                <div className="footer__container">
                    <div className="footer__grid">
                        {/* Brand */}
                        <div className="footer__column footer__column--brand">
                            <div className="brand-info">
                                {brand?.image && (
                                    <Link
                                        to="/"
                                        className="brand-info__logo"
                                        aria-label={`${brand.name || "Brand"} home`}
                                    >
                                        <img
                                            src={brand.image}
                                            alt={brand.name || "Logo"}
                                            loading="lazy"
                                        />
                                    </Link>
                                )}

                                {brand?.description && (
                                    <p className="brand-info__text">
                                        {brand.description}
                                    </p>
                                )}
                            </div>
                        </div>

                        {/* Footer menus */}
                        {menus.map((menu) => (
                            <div
                                key={menu.id ?? menu.slug}
                                className="footer__column footer__column--menu"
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
                                        aria-controls={`footer-menu-${menu.slug}`}
                                    >
                                        <span className="label">
                                            {menu.title}
                                        </span>

                                        <ChevronRight
                                            className="icon"
                                            size={20}
                                            aria-hidden="true"
                                        />
                                    </button>

                                    <div className="accordion-block__header accordion-block-desktop">
                                        <h3 className="label">
                                            {menu.title}
                                        </h3>
                                    </div>

                                    <div
                                        id={`footer-menu-${menu.slug}`}
                                        className="accordion-block__body"
                                        hidden={
                                            activeAccordion !== menu.slug
                                        }
                                    >
                                        <ul className="footer-menu">
                                            {(Array.isArray(menu.links)
                                                ? menu.links
                                                : []
                                            ).map((link) => (
                                                <li
                                                    key={link.slug ?? link.path}
                                                    className="footer-menu__item"
                                                >
                                                    <Link
                                                        to={link.path || "/"}
                                                        className="link-hover-line"
                                                    >
                                                        {link.label}
                                                    </Link>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        ))}

                        {/* Contact */}
                        {contact && (
                          <div className="footer__column footer__column--brand">
                                <div className="brand-info">
                                    <h3 className="brand-info__heading">
                                        {contact.title || "Contact"}
                                    </h3>

                                    {contact.email && (
                                        <p className="brand-info__text">
                                            <a
                                                href={`mailto:${contact.email}`}
                                                className="link-hover-line"
                                            >
                                                {contact.email}
                                            </a>
                                        </p>
                                    )}

                                    {contact.phone && (
                                        <p className="brand-info__text">
                                            <a
                                                href={`tel:${contact.phone.replace(
                                                    /[^\d+]/g,
                                                    ""
                                                )}`}
                                                className="link-hover-line"
                                            >
                                                {contact.phone}
                                            </a>
                                        </p>
                                    )}

                                    {Array.isArray(contact.address) &&
                                        contact.address.map(
                                            (address, index) => (
                                                <p
                                                    key={`${address}-${index}`}
                                                    className="brand-info__text"
                                                >
                                                    {address}
                                                </p>
                                            )
                                        )}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Copyright */}
            <div className="copy-right">
                <div className="container-fluid">
                    <div className="copy-right__container">
                        <p className="copy-right__left">
                            &copy; {new Date().getFullYear()}{" "}
                            {copyright || "All rights reserved."}
                        </p>

                        <div className="copy-right__right">
                            <Link
                                to="/privacy-policy"
                                className="link-hover-line"
                            >
                                Privacy Policy
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

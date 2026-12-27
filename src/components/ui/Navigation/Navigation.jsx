
import "./Navigation.scss";

import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router";
import { GridLinesHorizontal, X } from "lucide-react";

import { getNavigation } from "../../../services/api";

const Navigation = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [navigation, setNavigation] = useState(null);

    useEffect(() => {
        let isMounted = true;

        const fetchNavigation = async () => {
            try {
                const data = await getNavigation();

                if (isMounted) {
                    setNavigation(data);
                }
            } catch (error) {
                if (isMounted) {
                    console.error("Failed to load navigation:", error);
                }
            }
        };

        fetchNavigation();

        return () => {
            isMounted = false;
        };
    }, []);

    const closeMenu = () => {
        setIsMenuOpen(false);
    };

    const toggleMenu = () => {
        setIsMenuOpen((prev) => !prev);
    };

    const brand = navigation?.brand;

    const menus = Array.isArray(navigation?.menus)
        ? navigation.menus
        : [];

    const ctaButton = navigation?.cta;

    const getLinkClass = ({ isActive }) =>
        `${isActive ? " link-hover" : "navigation-menu__link link-hover-line"}`;

    return (
        <header
            className={`navigation${isMenuOpen ? " menubar-open" : ""}`}
        >
            <div className="container-fluid">
                <nav
                    className="navigation__container"
                    aria-label="Main navigation"
                >
                    {/* Mobile menu toggle */}
                    <button
                        type="button"
                        className="navigation__toggler"
                        onClick={toggleMenu}
                        aria-label={
                            isMenuOpen
                                ? "Close navigation menu"
                                : "Open navigation menu"
                        }
                        aria-expanded={isMenuOpen}
                        aria-controls="primary-navigation"
                    >
                        {isMenuOpen ? (
                            <X size={22} />
                        ) : (
                            <GridLinesHorizontal size={22} />
                        )}
                    </button>

                    {/* Brand logo */}
                    <Link
                        to="/"
                        className="navigation__logo"
                        onClick={closeMenu}
                        aria-label={`${brand?.name ?? "Harmony Haven"} home`}
                    >
                        {brand?.image && (
                            <img
                                src={brand.image}
                                alt={brand.name ?? "Harmony Haven"} />
                        )}
                    </Link>

                    {/* Navigation menu */}
                    <div
                        id="primary-navigation"
                        className="navigation-menu"
                    >
                        <div className="navigation-menu__header">
                            <button
                                type="button"
                                className="navigation-menu__close"
                                onClick={closeMenu}
                                aria-label="Close navigation menu"
                            >
                                <X size={22} />
                            </button>
                        </div>

                        <ul className="navigation-menu__list">
                            {menus.map(({ id, slug, path, label }) => (
                                <li
                                    key={id ?? slug ?? path}
                                    className="navigation-menu__item"
                                >
                                    <NavLink
                                        to={path || "/"}
                                        end={path === "/"}
                                        className={getLinkClass}
                                        onClick={closeMenu}
                                    >
                                        {label}
                                    </NavLink>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Call-to-action button */}
                    {ctaButton && (
                        <div className="navigation__actions">
                            <Link
                                to={ctaButton.path || "/contact"}
                                className="button-default"
                                onClick={closeMenu}
                            >
                                <span className="button-default__label">
                                    {ctaButton.label || "Get Support"}
                                </span>
                            </Link>
                        </div>
                    )}
                </nav>
            </div>
        </header>
    );
};

export default Navigation;

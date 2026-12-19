import "./Navigation.scss";
import { LayoutGridCircles, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router";
import { getNavigation } from "../../../services/api";

const Navigation = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [navigation, setNavigation] = useState(null);

    useEffect(() => {
        const fetchNavigation = async () => {
            try {
                const data = await getNavigation();
                setNavigation(data);
            } catch (error) {
                console.error("Failed to load navigation:", error);
            }
        };

        fetchNavigation();
    }, []);

    const toggleMenu = () => {
        setIsMenuOpen((prev) => !prev);
    };

    const closeMenu = () => {
        setIsMenuOpen(false);
    };

    const brand = navigation?.brand;
    const menus = Array.isArray(navigation?.menus)
        ? navigation.menus
        : [];
    const contact = navigation?.contact;

    return (
        <header
            className={`navigation ${isMenuOpen ? "menubar-open" : ""
                }`}
        >
            <div className="container-fluid">
                <nav className="navigation__container">
                    <button
                        type="button"
                        className="navigation__toggler"
                        onClick={toggleMenu}
                        aria-label="Open navigation menu"
                        aria-expanded={isMenuOpen}
                    >
                        <LayoutGridCircles size={22} />
                    </button>

                    <Link
                        to="/"
                        className="navigation__logo"
                        onClick={closeMenu}
                    >
                        Logo
                    </Link>

                    <div className="navigation-menu">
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
                                    key={id ?? slug}
                                    className="navigation-menu__item"
                                >
                                    <Link
                                        to={path || "/"}
                                        className="link-hover-line"
                                        onClick={closeMenu}
                                    >
                                        {label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="navigation__actions">
                        {contact && (
                            <Link
                                to={contact.path || "/book-session"}
                                className="button-default"                            >
                                <div className="button-default__label">
                                    {contact.label || "Get Support"}
                                </div>
                            </Link>
                        )}
                    </div>
                </nav>
            </div>
        </header>
    );
};

export default Navigation;
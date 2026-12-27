
import { Link } from "react-router";
import { ArrowRight } from "lucide-react";

import "./EmptyState.scss";

const EmptyState = ({ content }) => {
    if (!content) return null;

    const {
        title,
        description,
    } = content;

    return (
        <main className="page-container">
            <section className="empty-state">
                <div className="container-fluid">
                    <div className="empty-state__container">
                        <div className="empty-state__content">
                            <h1 className="main-title empty-state__title">
                                {title}
                            </h1>

                            <p className="empty-state__desc">
                                {description}
                            </p>

                            <Link to="/" className="button-default">
                                <span className="button-default__label">
                                    Go to home
                                </span>

                                <span className="button-default__icon" aria-hidden="true">
                                    <ArrowRight size={18} />
                                </span>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default EmptyState;

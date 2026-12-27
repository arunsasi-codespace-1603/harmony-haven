
import { Link } from "react-router";
import "./NotFound.scss";
import { ArrowRight } from "lucide-react";

const NotFound = () => {
    return (
        <main className="page-container">
            <div className="not-found">
                <div className="container-fluid">
                    <div className="not-found__container">
                        <div className="not-found__content">
                            <span className="not-found__code">404</span>

                            <h1 className="main-title not-found__title">Page not found</h1>
                            <div className="not-found__desc">
                                <p>
                                    The page you're looking for may have been moved,
                                    removed, or doesn't exist.
                                </p>
                            </div>

                            <Link to="/"
                                className="button-default">
                                <span className="button-default__label">
                                  Go to home
                                </span>
                                <span className="button-default__icon">
                                    <ArrowRight />
                                </span>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
};

export default NotFound;

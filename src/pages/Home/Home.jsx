import "./Home.scss";

import { useEffect, useState } from "react";
import { data, Link } from "react-router";
import Hero from "../../components/ui/Hero/Hero";
import { getPageContent } from "../../services/api";

const Home = () => {
    const [pageContent, setPageContent] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let isMounted = true;

        const fetchPageContent = async () => {
            try {
                const pageData = await getPageContent("homepage");

                if (isMounted) {
                    setPageContent(pageData);
                }
            } catch (error) {
                if (isMounted) {
                    setError("Failed to load homepage content.");
                    console.error("Failed to fetch homepage:", error);
                }
            } finally {
                if (isMounted) {
                    setIsLoading(false);
                }
            }
        };

        fetchPageContent();

        return () => {
            isMounted = false;
        };
    }, []);

    if (isLoading) {
        return <p className="page-loading">Loading homepage...</p>;
    }

    if (error || !pageContent) {
        return (
            <p role="alert">
                {error || "Homepage content is unavailable."}
            </p>
        );
    }

    const sections = pageContent.sections || {};

    return (
        <main>
            {sections.hero && (
                <Hero content={sections.hero} />
            )}
        </main>
    );
};
export default Home;
import { getAboutSectionContent } from "../../../services/api";
import TagLine from "../../ui/TagLine/TagLine";
import "./IntroAbout.scss";

import { useEffect, useState } from "react";
const IntroAbout = () => {
    const [aboutPage, setAboutPage] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [serverError, setServerError] = useState("");

    useEffect(() => {
        let isMounted = true;
        const fetchPageContent = async () => {
            try {
                const pageContent = await getAboutSectionContent();
                if (isMounted) {
                    setAboutPage(pageContent);
                }
            } catch (error) {
                console.error("Error fetching About section:", error);
                if (isMounted) {
                    setServerError("Unable to load content.");
                }
            } finally {
                if (isMounted) {
                    setIsLoading(false);
                }
            }
        }
        fetchPageContent();

        return () => {
            isMounted = false;
        };
    }, []);


    if (isLoading) {
        return (
            <section className="about" aria-busy="true">
                <div className="container-fluid">
                    <p role="status">Loading About section...</p>
                </div>
            </section>
        );
    }

    if (serverError) {
        return (
            <section className="about">
                <div className="container-fluid">
                    <p role="alert">{serverError}</p>
                </div>
            </section>
        );
    }

    if (
        !aboutPage ||
        typeof aboutPage !== "object" ||
        Object.keys(aboutPage).length === 0
    ) {
        return null;
    }

    const sectionTag = aboutPage.mainTag;
    const descriptionParagraph = Array.isArray(
        aboutPage.sectionDescription
    )
        ? aboutPage.sectionDescription
        : [];

    return (
        <section className="section-heading intro-about">
            <div className="container-fluid">
                <div className="section-heading__container">
                    <div className="section-heading__caption">

                        {sectionTag && (
                            <TagLine message={sectionTag} />
                        )}

                        {aboutPage.mainTitle && (
                            <h2 className="main-title">
                                {aboutPage.mainTitle}
                            </h2>
                        )}

                    </div>

                    <div className="section-heading__content">
                        <div className="intro-about__content">

                            {aboutPage.sectionTitle && (
                                <h3 className="intro-about__title">
                                    {aboutPage.sectionTitle}
                                </h3>
                            )}

                            {descriptionParagraph.map((para, index) => (
                                <p
                                    key={`${index}-${para}`}
                                    className="intro-about__desc"
                                >
                                    {para}
                                </p>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
export default IntroAbout;
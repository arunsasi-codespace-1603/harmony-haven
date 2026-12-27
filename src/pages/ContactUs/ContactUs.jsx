
import "./ContactUs.scss";

import { useEffect, useState } from "react";

import { getPageContent } from "../../services/api";

import Contact from "../../components/sections/Contact/Contact";
import SectionHeroImage from "../../components/ui/SectionHeroImage/SectionHeroImage";
import PageLoading from "../../components/ui/PageLoading/PageLoading";

const ContactUs = () => {
    const [pageContact, setPageContact] = useState(null);
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const controller = new AbortController();

        const fetchContactPage = async () => {
            try {
                const data = await getPageContent("contact", {
                    signal: controller.signal,
                });

                setPageContact(data);
            } catch (error) {
                if (error.name === "AbortError") return;

                console.error("Failed to fetch contact page:", error);
                setError("Unable to load the contact page. Please try again.");
            } finally {
                if (!controller.signal.aborted) {
                    setIsLoading(false);
                }
            }
        };

        fetchContactPage();

        return () => controller.abort();
    }, []);

    if (isLoading) {
        const pageContent = "Loading content, please wait...";
        return (
            <PageLoading content={pageContent} />
        );
    }

    if (error) {
        return (
            <main className="contact-page page-container">
                <p role="alert">{error}</p>
            </main>
        );
    }

    const sections = pageContact?.sections ?? {};
    const { hero, contactInfo } = sections;

    const contactItems = Array.isArray(contactInfo?.items)
        ? contactInfo.items
        : [];

    return (
        <main className="contact-page">
            <div className="page-container">
                {hero && <SectionHeroImage content={hero} />}

                {contactInfo && (
                    <section
                        className="contact-info section-padding padding-bottom-0"
                        aria-labelledby="contact-info-title"
                    >
                        <div className="container">
                            {contactInfo.title && (
                                <h2
                                    id="contact-info-title"
                                    className="contact-info__title"
                                >
                                    {contactInfo.title}
                                </h2>
                            )}

                            {contactItems.length > 0 && (
                                <div className="contact-info__grid">
                                    {contactItems.map((item, index) => (
                                        <article
                                            className="contact-info__column"
                                            key={item.id ?? index}
                                        >
                                            {item.title && (
                                                <h3 className="contact-info__heading">
                                                    {item.title}
                                                </h3>
                                            )}

                                            {(item.label || item.email) && (
                                                <div className="contact-info__details">
                                                    {item.label && (
                                                        <div className="contact-info__label">
                                                            {item.label}
                                                        </div>
                                                    )}

                                                    {item.email && (
                                                        <div className="contact-info__value">
                                                            <a
                                                                href={`mailto:${item.email}`}
                                                                className="link-hover-line"
                                                            >
                                                                {item.email}
                                                            </a>
                                                        </div>
                                                    )}
                                                </div>
                                            )}

                                            {item.description && (
                                                <p className="contact-info__address">
                                                    {item.description}
                                                </p>
                                            )}
                                        </article>
                                    ))}
                                </div>
                            )}
                        </div>
                    </section>
                )}

                <Contact />
            </div>
        </main>
    );
};

export default ContactUs;


import "./ContactUs.scss";

import { useEffect, useState } from "react";

import Contact from "../../components/sections/Contact/Contact";
import SectionHeroImage from "../../components/ui/SectionHeroImage/SectionHeroImage";
import { getPageContent } from "../../services/api";

const ContactUs = () => {
    const [pageContact, setPageContact] = useState(null);

    useEffect(() => {
        const fetchPage = async () => {
            try {
                const page = await getPageContent("contact");
                setPageContact(page);
            } catch (error) {
                console.error("Failed to fetch contact page:", error);
            }
        };

        fetchPage();
    }, []);

    // Extract contact information from the API response
    const contactInfo = pageContact?.sections?.contactInfo;
    const contactItems = contactInfo?.items ?? [];
    const sectionHero = pageContact?.sections?.hero;
    console.log(sectionHero)
    return (
        <main className="contact-page">
            <div className="page-container">

                <SectionHeroImage content={sectionHero} />
                {contactInfo && (
                    <section className="contact-info">
                        <div className="container">

                            {contactInfo.title && (
                                <h2 className="contact-info__title">
                                    {contactInfo.title}
                                </h2>
                            )}

                            <div className="contact-info__grid">
                                {contactItems.map((item) => (
                                    <div
                                        className="contact-info__column"
                                        key={item.id}
                                    >
                                        <h3 className="contact-info__heading">
                                            {item.title}
                                        </h3>

                                        <div className="contact-info__details">
                                            <div className="contact-info__label">
                                                {item.label}
                                            </div>

                                            <div className="contact-info__value">
                                                <a
                                                    href={`mailto:${item.email}`}
                                                    className="link-hover-line"
                                                >
                                                    {item.email}
                                                </a>
                                            </div>
                                        </div>

                                        <p className="contact-info__address">
                                            {item.description}
                                        </p>
                                    </div>
                                ))}
                            </div>

                        </div>
                    </section>
                )}
                <Contact />

            </div>
        </main>
    );
};

export default ContactUs;

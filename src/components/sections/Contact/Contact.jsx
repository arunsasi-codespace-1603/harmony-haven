
import "./Contact.scss";

import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";

import TagLine from "../../ui/TagLine/TagLine";
import { getContactSection } from "../../../services/api";

const contactFields = [
    {
        id: "fullName",
        label: "Full Name",
        type: "text",
        placeholder: "Full Name",
        autoComplete: "name",
        required: true,
    },
    {
        id: "email",
        label: "Email",
        type: "email",
        placeholder: "you@email.com",
        autoComplete: "email",
        required: true,
    },
    {
        id: "phone",
        label: "Phone Number",
        type: "tel",
        placeholder: "+91 00000-00000",
        autoComplete: "tel",
        required: false,
    },
];

const Contact = () => {
    const [pageContact, setPageContact] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [serverError, setServerError] = useState("");

    useEffect(() => {
        const controller = new AbortController();

        const fetchContact = async () => {
            try {
                const data = await getContactSection("contact", {
                    signal: controller.signal,
                });

                setPageContact(data);
            } catch (error) {
                if (error.name === "AbortError") return;

                console.error("Failed to fetch contact section:", error);
                setServerError("Unable to load contact content.");
            } finally {
                if (!controller.signal.aborted) {
                    setIsLoading(false);
                }
            }
        };

        fetchContact();

        return () => controller.abort();
    }, []);

    if (isLoading) {
        return (
            <section className="contact" aria-busy="true">
                <div className="container">
                    <p role="status">Loading contact content...</p>
                </div>
            </section>
        );
    }

    if (serverError) {
        return (
            <section className="contact">
                <div className="container">
                    <p role="alert">{serverError}</p>
                </div>
            </section>
        );
    }

    if (!pageContact) return null;

    const {
        tagline,
        heading,
        description,
        image,
        imageAlt
    } = pageContact;

    return (
        <section className="contact section-padding">
            <div className="container">
                <div className="contact__container">
                    <div className="contact__intro">
                        {tagline &&
                            <TagLine message={tagline} />
                        }

                        {heading && (
                            <h2 className="contact__title">
                                {heading}
                            </h2>
                        )}

                        {description && (
                            <p className="contact__desc">
                                {description}
                            </p>
                        )}

                        {image && (
                            <div className="contact__image">
                                <img
                                    src={image}
                                    alt={imageAlt || ""}
                                    loading="lazy"
                                />
                            </div>
                        )}
                    </div>

                    <form className="contact__form">
                        <div className="contact__fields">
                            {contactFields.map((field) => (
                                <div
                                    className="form-field form-field--full"
                                    key={field.id}
                                >
                                    <label htmlFor={field.id}>
                                        {field.label}
                                    </label>

                                    <input
                                        id={field.id}
                                        name={field.id}
                                        type={field.type}
                                        placeholder={field.placeholder}
                                        autoComplete={field.autoComplete}
                                        required={field.required}
                                    />
                                </div>
                            ))}

                            <div className="form-field form-field--full">
                                <label htmlFor="message">Message</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    placeholder="How can we help you?"
                                    rows={5}
                                    required
                                />
                            </div>
                        </div>

                        <button
                            className="button-default"
                            type="submit"
                        >
                            <span className="button-default__label">
                                Send Message
                            </span>

                            <span className="button-default__icon">
                                <ArrowRight size={18} aria-hidden="true" />
                            </span>
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Contact;

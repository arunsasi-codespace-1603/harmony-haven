import "./Booking.scss";
import { ArrowRight, Mail, MapPin, PhoneCall } from "lucide-react";

import TagLine from "../../ui/TagLine/TagLine";
const Booking = () => {
    return (
        <div className="booking-page">
            <section className="booking-section section-padding">
                <div className="container">
                    <div className="booking-section__layout">


                        <div className="booking-section__content">
                            <div className="booking-section__box-content">
                                <TagLine message={"Book a consultation"} />
                                <h1 className="booking-section__title">
                                    Let's take the first step towards feeling better.
                                </h1>

                                <div className="booking-section__description">
                                    <p>
                                        Connect with us to explore the support that best fits your
                                        needs. We're here to listen and help you find the right path
                                        forward.
                                    </p>
                                </div>

                                <div className="booking-section__divider"></div>

                                <div className="address">
                                    <div className="address__group">
                                        <div className="address__icon">
                                            <Mail size={18} />
                                        </div>
                                        <div className="address__label">
                                            support@harmonyhaven.com
                                        </div>
                                    </div>

                                    <div className="address__group">
                                        <div className="address__icon">
                                            <PhoneCall size={18} />
                                        </div>
                                        <div className="address__label">
                                            +91 98765 43210
                                        </div>
                                    </div>

                                    <div className="address__group">
                                        <div className="address__icon">
                                            <MapPin size={18} />
                                        </div>
                                        <div className="address__label">
                                            <h5 className="address__title">Harmony Haven Wellness Centre</h5>
                                            Kochi, Kerala, India
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>


                        <div className="booking-section__form-wrapper">
                            <form className="booking-form">
                                <div className="booking-form__header">
                                    <h2 className="booking-form__title">
                                        Get A Free Consultation
                                    </h2>
                                </div>
                                <div className="booking-form__body">
                                    <div className="form-field form-field--full">
                                        <label htmlFor="name">Full Name</label>
                                        <input
                                            type="name"
                                            id="name"
                                            name="name"
                                            placeholder="John Lewis"
                                            autoComplete="email"
                                            required
                                        />
                                    </div>

                                    <div className="form-field form-field--full">
                                        <label htmlFor="phone">Phone Number</label>
                                        <input
                                            type="tel"
                                            id="phone"
                                            name="phone"
                                            placeholder="+91 000000 0000"
                                            autoComplete="tel"
                                        />
                                    </div>

                                    <div className="form-field form-field--full">
                                        <label htmlFor="service">Choose a Service</label>
                                        <select id="service" name="service" className="" required>
                                            <option value="" disabled>
                                                Select a service
                                            </option>
                                            <option value="teen-support">Teen Support</option>
                                            <option value="couple-care">Couple Care</option>
                                            <option value="individual-counselling">
                                                Individual Counselling
                                            </option>
                                            <option value="family-wellness">Family Wellness</option>
                                        </select>
                                    </div>

                                    <div className="form-field form-field--full">
                                        <label htmlFor="message">Your Message</label>
                                        <textarea
                                            id="message"
                                            name="message"
                                            placeholder="How can we help you?"
                                            rows="4"
                                        ></textarea>
                                    </div>

                                    <div className="form-field__button">
                                        <button
                                            type="submit"
                                            className="button-default">
                                            <div className="button-default__label">
                                                Book a slot
                                            </div>
                                            <div className="button-default__icon">
                                                <ArrowRight size={22} />
                                            </div>
                                        </button>
                                    </div>

                                </div>



                            </form>
                        </div>

                    </div>
                </div>
            </section>
        </div>
    )
}
export default Booking

import "./ServiceDetails.scss";

import { useEffect, useState } from "react";
import { useParams } from "react-router";

import { getDetailsPage } from "../../services/api";

import ServiceBenefits from "../../components/sections/service-details/ServiceBenefits/ServiceBenefits";
import SectionOverview from "../../components/ui/SectionOverview/SectionOverview";
import SectionHeroImages from "../../components/ui/SectionHeroImage/SectionHeroImage";
import VideoBanner from "../../components/sections/VideoBanner/VideoBanner";
import Bookings from "../../components/sections/Booking/Booking";
import ServiceInformation from "../../components/sections/service-details/ServiceInformation/ServiceInformation";

const ServiceDetails = () => {
    const { slug } = useParams();

    const [page, setPage] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let isActive = true;

        const fetchPage = async () => {
            setLoading(true);
            setError("");

            try {
                const data = await getDetailsPage(slug);

                if (isActive) {
                    setPage(data);
                }
            } catch (err) {
                if (isActive) {
                    setError(
                        err.message || "Unable to load this service page."
                    );
                    setPage(null);
                }
            } finally {
                if (isActive) {
                    setLoading(false);
                }
            }
        };

        if (slug) {
            fetchPage();
        } else {
            setError("Service page not found.");
            setLoading(false);
        }

        return () => {
            isActive = false;
        };
    }, [slug]);

    if (loading) {
        return (
            <main className="service-details">
                <div className="page-container">
                    <p>Loading service details...</p>
                </div>
            </main>
        );
    }

    if (error || !page) {
        return (
            <main className="service-details">
                <div className="page-container">
                    <p role="alert">
                        {error || "Service page not found."}
                    </p>
                </div>
            </main>
        );
    }

    const { sections = {} } = page;
    console.log(sections)
    return (
        <main className="service-details">
            <div className="page-container">

                <SectionHeroImages
                    content={sections.hero}
                />

                <SectionOverview
                    content={sections.overview}
                />

                <ServiceInformation
                    content={sections.information}
                />

                <ServiceBenefits
                    content={sections.benefits}
                />

                <VideoBanner
                    content={sections.videoBanner}
                />

                <Bookings />



            </div>
        </main>
    );
};

export default ServiceDetails;

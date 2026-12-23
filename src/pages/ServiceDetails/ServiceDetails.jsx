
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
        if (!slug) {
            setError("Service page not found.");
            setLoading(false);
            return;
        }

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
                    setPage(null);
                    setError(
                        err.message || "Unable to load this service page."
                    );
                }
            } finally {
                if (isActive) {
                    setLoading(false);
                }
            }
        };

        fetchPage();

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

    const sections = page.sections ?? {};

    return (
        <main className="service-details">
            <div className="page-container">
                {sections.hero && (
                    <SectionHeroImages content={sections.hero} />
                )}

                {sections.overview && (
                    <SectionOverview content={sections.overview} />
                )}

                {sections.information && (
                    <ServiceInformation content={sections.information} />
                )}

                {sections.benefits && (
                    <ServiceBenefits content={sections.benefits} />
                )}

                {sections.videoBanner && (
                    <VideoBanner content={sections.videoBanner} />
                )}

                <Bookings />
            </div>
        </main>
    );
};

export default ServiceDetails;

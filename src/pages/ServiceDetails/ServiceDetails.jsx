
import "./ServiceDetails.scss";

import { useEffect, useState } from "react";
import { useParams } from "react-router";

import { getDetailsPage } from "../../services/api";

import ServiceBenefits from "../../components/sections/service-details/ServiceBenefits/ServiceBenefits";
import ServiceInformation from "../../components/sections/service-details/ServiceInformation/ServiceInformation";
import VideoBanner from "../../components/sections/VideoBanner/VideoBanner";
import Bookings from "../../components/sections/Booking/Booking";
import SectionOverview from "../../components/ui/SectionOverview/SectionOverview";
import SectionHeroImages from "../../components/ui/SectionHeroImage/SectionHeroImage";
import PageLoading from "../../components/ui/PageLoading/PageLoading";
import EmptyState from "../EmptyState/EmptyState";

const ServiceDetails = () => {
    const { slug } = useParams();

    const [page, setPage] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    useEffect(() => {
        let isActive = true;

        const fetchPage = async () => {
            setLoading(true);
            setError(false);
            setPage(null);

            if (!slug) {
                setError(true);
                setLoading(false);
                return;
            }

            try {
                const data = await getDetailsPage(slug);

                if (!isActive) return;

                if (!data) {
                    setError(true);
                    return;
                }

                setPage(data);
            } catch {
                if (isActive) {
                    setError(true);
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
        return <PageLoading content="Loading content, please wait..." />;
    }

    if (error || !page) {
        return (
            <EmptyState
                content={{
                    title: "Content Unavailable",
                    description:
                        "Sorry, we're updating this page. Please try again later.",
                }}
            />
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

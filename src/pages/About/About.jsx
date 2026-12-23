import "./About.scss";
import { useEffect, useState } from "react";

import {
    getHeroBanners,
    getPageContent,
} from "../../services/api";

import AboutHero from "../../components/sections/about/AboutHero/AboutHero";
import AboutOverView from "../../components/sections/about/AboutOverView/AboutOverView";
import AboutValues from "../../components/sections/about/AboutValues/AboutValues";
import WellnessGallery from "../../components/sections/about/WellnessGallery/WellnessGallery";

const About = () => {
    const [pageAbout, setPageAbout] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let isMounted = true;

        const fetchPageData = async () => {
            try {
                const [page] = await Promise.all([
                    getPageContent("about"),
                ]);

                if (isMounted) {
                    setPageAbout(page);
                }
            } catch (error) {
                if (isMounted) {
                    setError("Unable to load the About page.");
                    console.error("Failed to fetch About page:", error);
                }
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        fetchPageData();

        return () => {
            isMounted = false;
        };
    }, []);

    if (loading) {
        return <main className="about-page">Loading...</main>;
    }

    if (error) {
        return <main className="about-page">{error}</main>;
    }

    if (!pageAbout) {
        return <main className="about-page">About page content unavailable.</main>;
    }

    const sections = pageAbout.sections ?? {};
    const imageGallery = pageAbout?.sections?.wellnessGallery?.items ?? [];

    return (
        <main className="about-page">
            <div className="page-container">
                <AboutHero content={sections.hero} />
                <AboutOverView content={sections.overview} />
                <WellnessGallery content={imageGallery} />
                <AboutValues content={sections.whyChooseUs} />
            </div>
        </main>
    );
};

export default About;
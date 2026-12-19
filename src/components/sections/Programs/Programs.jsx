
import "./Programs.scss";

import { useEffect, useState } from "react";
import { getProgramsSectionContent } from "../../../services/api";

import ProgramCard from "../../ui/ProgramCard/ProgramCard";
import TagLine from "../../ui/TagLine/TagLine";

const Programs = () => {
    const [programsPage, setProgramsPage] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [serverError, setServerError] = useState("");

    useEffect(() => {
        let isMounted = true;

        const fetchProgramsContent = async () => {
            try {
                const data = await getProgramsSectionContent();

                if (isMounted) {
                    setProgramsPage(data);
                }
            } catch (error) {
                console.error("Error fetching programs section:", error);

                if (isMounted) {
                    setServerError("Unable to load programs. Please try again later.");
                }
            } finally {
                if (isMounted) {
                    setIsLoading(false);
                }
            }
        };

        fetchProgramsContent();

        return () => {
            isMounted = false;
        };
    }, []);

    if (isLoading) {
        return (
            <section className="support-programs" aria-busy="true">
                <div className="container-fluid">
                    <p role="status">Loading programs...</p>
                </div>
            </section>
        );
    }

    if (serverError) {
        return (
            <section className="support-programs">
                <div className="container-fluid">
                    <p role="alert">{serverError}</p>
                </div>
            </section>
        );
    }

    if (!programsPage || typeof programsPage !== "object") {
        return null;
    }

    const {
        mainTag,
        mainTitle,
        sectionDescription,
        services,
    } = programsPage;

    const programList = Array.isArray(services) ? services : [];

    return (
        <section className="support-programs">
            <div className="container-fluid">
                <div className="support-programs__layout">
                    <div className="support-programs__intro">
                        {mainTag && <TagLine message={mainTag} />}

                        {mainTitle && (
                            <h2 className="support-programs__title">
                                {mainTitle}
                            </h2>
                        )}

                        {sectionDescription && (
                            <p className="support-programs__desc">
                                {sectionDescription}
                            </p>
                        )}
                    </div>

                    {programList.length > 0 && (
                        <div className="support-programs__grid">
                            {programList.map((program, index) => (
                                <ProgramCard
                                    key={program.id ?? index}
                                    content={program}
                                    number={index + 1}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default Programs;


import "./Programs.scss";

import ProgramCard from "../../ui/ProgramCard/ProgramCard";
import TagLine from "../../ui/TagLine/TagLine";

const Programs = ({ content }) => {
    if (!content) return null;

    const {
        id = "support-programs",
        eyebrow,
        tagline,
        description,
        items = [],
    } = content;

    const titleId = `${id}-title`;

    return (
        <section
            id={id}
            className="support-programs section-padding"
            aria-labelledby={tagline ? titleId : undefined}
        >
            <div className="container-fluid">
                <div className="support-programs__layout">
                    <div className="support-programs__intro">
                        {eyebrow && <TagLine message={eyebrow} />}

                        {tagline && (
                            <h2
                                id={titleId}
                                className="support-programs__title"
                            >
                                {tagline}
                            </h2>
                        )}

                        {description && (
                            <p className="support-programs__desc">
                                {description}
                            </p>
                        )}
                    </div>

                    {items.length > 0 && (
                        <div className="support-programs__grid">
                            {items.map((program, index) => (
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

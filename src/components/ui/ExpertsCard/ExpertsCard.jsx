import "./ExpertsCard.scss";

const ExpertsCard = ({ content }) => {
    console.log(content)
    if (!content) return null;
    const {
        name,
        role,
        image,
        imageAlt,
        expertise,
        email,
        socialMedia: { },
        description,
        availability
    } = content;
    const expertize = expertise;
    return (
        <div className="experts-card">
            <div className="experts-card__image">
                <img src={image} alt={imageAlt} />
                <div className="experts-card__nav">
                    <h4 className="experts-card__title">
                        {name}
                    </h4>
                    <div className="experts-card__role">
                        {role}
                    </div>
                </div>
            </div>
            <div className="experts-card__content">
                <div
                    className={`active-indicator ${availability
                        ? "active-indicator--active"
                        : "active-indicator--offline"
                        }`}>

                    {/* <div className="active-indiactor"></div> */}
                    {availability ? "Available" : "Offline"}
                </div>
                <div className="content-group">
                    {expertise.length > 0 && (
                        <div className="content-group__container">
                            {expertise.map((expertise) => (
                                <div
                                    key={expertise}
                                    className="content-group__tag">
                                    {expertise}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
export default ExpertsCard;
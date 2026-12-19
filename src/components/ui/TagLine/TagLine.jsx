const TagLine = ({ message }) => {
    return (
        <div className="tagline">
            <span
                className="tagline__icon"
                aria-hidden="true"
            />

            <span className="tagline__label">
                {message}
            </span>
        </div>
    );
}
export default TagLine;
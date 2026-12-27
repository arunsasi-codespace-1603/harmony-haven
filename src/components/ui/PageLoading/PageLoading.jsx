import "./PageLoading.scss";

const PageLoading = ({ content }) => {
    if (!content) return null;
    return (
        <section className="page-loading">
            <div className="container">
                <div className="page-loading__container">
                    <span className="loader"></span>
                    <h4 className="page-loading__title">
                        {content}
                    </h4>
                </div>
            </div>
        </section>
    );
}
export default PageLoading;
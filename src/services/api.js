// const BASE_URL = "https://harmony-haven-api.onrender.com";

const BASE_URL = process.env.PUBLIC_URL || "";
const DB_URL = `${BASE_URL}/db.json`;

// Fetch the complete static database
const fetchDatabase = async (options = {}) => {
    const response = await fetch(DB_URL, options);

    if (!response.ok) {
        throw new Error(
            `Failed to fetch database: ${response.status}`
        );
    }

    return response.json();
};

// Fetch Navigation
export const getNavigation = async (options = {}) => {
    const data = await fetchDatabase(options);
    return data.navigation ?? null;
};

// Fetch Footer
export const getFooter = async (options = {}) => {
    const data = await fetchDatabase(options);
    return data.footer ?? null;
};

// Fetch Pages
export const getPageContent = async (pageId, options = {}) => {
    const data = await fetchDatabase(options);

    return (
        data.pages?.find(
            (page) => page.id === pageId || page.slug === pageId
        ) ?? null
    );
};

// Fetch Contact Section
export const getContactSection = async (sectionId, options = {}) => {
    const data = await fetchDatabase(options);

    return (
        data.sections?.find(
            (section) => section.id === sectionId
        ) ?? null
    );
};

// Fetch Details Page
export const getDetailsPage = async (pageSlug, options = {}) => {
    return getPageContent(pageSlug, options);
};

// Fetch Experts
export const getExperts = async (options = {}) => {
    const data = await fetchDatabase(options);
    return data.experts ?? [];
};

// Fetch Experts by IDs
export const getExpertsByIds = async (
    expertIds = [],
    options = {}
) => {
    const experts = await getExperts(options);

    // Preserve the order of IDs specified in db.json
    return expertIds
        .map((id) =>
            experts.find((expert) => expert.id === id)
        )
        .filter(Boolean);
};

// const BASE_URL = "https://harmony-haven-api.onrender.com";
const BASE_URL = "http://localhost:3001";
// Fetch Navigation
export const getNavigation = async () => {
    const response = await fetch(`${BASE_URL}/navigation`);

    if (!response.ok) {
        throw new Error("Failed to fetch content");
    }

    const data = await response.json();

    return data;
};

// Fetch Footer
export const getFooter = async () => {
    const response = await fetch(`${BASE_URL}/footer`);

    if (!response.ok) {
        throw new Error("Failed to fetch data");
    }

    return response.json();
}

// Fetch Pages
export const getPageContent = async (pageId) => {
    const response = await fetch(
        `${BASE_URL}/pages/${pageId}`
    );

    if (!response.ok) {
        throw new Error(`Failed to fetch ${pageId} page`);
    }

    return response.json();
};

// Fetch contsct section
export const getContactSection = async (sectionId, options = {}) => {
    const response = await fetch(
        `${BASE_URL}/sections/${sectionId}`,
        options
    );

    if (!response.ok) {
        throw new Error(`Failed to fetch section: ${sectionId}`);
    }

    return response.json();
};


export const getDetailsPage = async (pageSlug) => {
    const response = await fetch(
        `${BASE_URL}/pages/${pageSlug}`
    );

    if (!response.ok) {
        throw new Error(`Failed to fetch ${pageSlug} page`);
    }

    return response.json();
};

// Fetch experts
export const getExperts = async (options = {}) => {
    const response = await fetch(`${BASE_URL}/experts`, options);

    if (!response.ok) {
        throw new Error("Failed to fetch experts");
    }

    return response.json();
};

export const getExpertsByIds = async (expertIds = []) => {
    const response = await fetch(`${BASE_URL}/experts`);

    if (!response.ok) {
        throw new Error("Failed to fetch experts");
    }

    const experts = await response.json();

    const featuredExperts = experts.filter((expert) =>
        expertIds.includes(expert.id)
    );

    return featuredExperts;
};
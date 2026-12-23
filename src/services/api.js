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

// export const getHeroData = async () => {
//     const response = await fetch(`${BASE_URL}/hero-section`);

//     if (!response.ok) {
//         throw new Error("Failed to fetch data");
//     }

//     return response.json();
// }

// export const getAboutSectionContent = async () => {
//     const response = await fetch(`${BASE_URL}/sections`);

//     if (!response.ok) {
//         throw new Error("Failed to fetch data");
//     }

//     const data = await response.json();
//     return data.about;
// }

// export const getServiceSectionContent = async () => {
//     const response = await fetch(`${BASE_URL}/sections`);

//     if (!response.ok) {
//         throw new Error("Failed to fetch data");
//     }

//     const data = await response.json();
//     return data.services;
// }

// export const getProgramsSectionContent = async () => {
//     const response = await fetch(`${BASE_URL}/sections`);

//     if (!response.ok) {
//         throw new Error("Failed to fetch data");
//     }

//     const data = await response.json();
//     return data.programs;
// }

// export const getHeroBanners = async (page) => {
//     const response = await fetch(
//         `${BASE_URL}/heroBanners?page=${page}`
//     );

//     if (!response.ok) {
//         throw new Error("Failed to fetch hero banners");
//     }

//     return response.json();
// };

// export const getVideoBanners = async (page = "homepage") => {
//     const response = await fetch(
//         `${BASE_URL}/videoBanners?page=${page}`
//     );

//     if (!response.ok) {
//         throw new Error("Failed to fetch hero banners");
//     }

//     return response.json();
// };


// export const getContactSection = async () => {
//     const response = await fetch(`${BASE_URL}/sections`);

//     if (!response.ok) {
//         throw new Error("Failed to fetch contact section");
//     }

//     const data = await response.json();

//     return data.contact;
// };



export const getDetailsPage = async (pageSlug) => {
    const response = await fetch(
        `${BASE_URL}/pages/${pageSlug}`
    );

    if (!response.ok) {
        throw new Error(`Failed to fetch ${pageSlug} page`);
    }

    return response.json();
};
// Path aset lokal di folder public/ (mis. "/images/products/a.webp").
export const assetUrl = (path) => `${import.meta.env.BASE_URL}${String(path).replace(/^\//, "")}`;

export const HERO_IMAGE = assetUrl("images/banners/aluminium-hero.webp");

// Mengolah src/data/products.js menjadi data siap pakai untuk halaman.
import { slugify } from "../utils/slug";
import { products as raw } from "./products";

export const products = raw.map((p) => ({
  code: null,
  image: null,
  gallery: [],
  specifications: null,
  featured: false,
  ...p,
  slug: p.slug ?? slugify(p.name),
  categorySlug: slugify(p.category),
}));

export const categories = [
  ...new Map(products.map((p) => [p.categorySlug, { name: p.category, slug: p.categorySlug }])).values(),
];

export const getProductBySlug = (slug) => products.find((p) => p.slug === slug);

export const getFeaturedProducts = (limit = 3) => {
  const featured = products.filter((p) => p.featured);
  return (featured.length ? featured : products).slice(0, limit);
};

export const getRelatedProducts = (product, limit = 3) =>
  products.filter((p) => p.categorySlug === product.categorySlug && p.id !== product.id).slice(0, limit);

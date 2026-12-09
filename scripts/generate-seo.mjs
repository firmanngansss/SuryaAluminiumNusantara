// Dijalankan setelah `vite build`: membuat dist/sitemap.xml dan dist/robots.txt.
// Alamat situs diambil dari SITE_URL (isi dengan domain final, mis. https://contoh.com),
// atau dari variabel bawaan Vercel/Netlify. Tanpa alamat, sitemap dilewati.
import { mkdirSync, writeFileSync } from "node:fs";
import { products } from "../src/data/products.js";
import { slugify } from "../src/utils/slug.js";

try {
  const host = (v) => (v && !/^https?:\/\//.test(v) ? `https://${v}` : v);
  const site = (
    host(process.env.SITE_URL) ||
    host(process.env.VERCEL_PROJECT_PRODUCTION_URL) ||
    process.env.URL || // Netlify
    ""
  ).replace(/\/+$/, "");

  mkdirSync("dist", { recursive: true });
  if (!site) {
    console.warn("[seo] SITE_URL belum diisi: sitemap.xml dilewati, robots.txt tanpa baris Sitemap.");
    writeFileSync("dist/robots.txt", "User-agent: *\nAllow: /\n");
  } else {
    const paths = [
      "/",
      "/about",
      "/products",
      "/contact",
      ...products.map((p) => `/products/${p.slug ?? slugify(p.name)}`),
    ];
    const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
    writeFileSync(
      "dist/sitemap.xml",
      `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths
        .map((p) => `  <url><loc>${esc(site + p)}</loc></url>`)
        .join("\n")}\n</urlset>\n`,
    );
    writeFileSync("dist/robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`);
    console.log(`[seo] sitemap.xml (${paths.length} URL) dan robots.txt dibuat untuk ${site}`);
  }
} catch (e) {
  // Kegagalan SEO tidak boleh menggagalkan build.
  console.warn("[seo] dilewati:", e.message);
}

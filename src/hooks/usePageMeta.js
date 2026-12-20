import { useEffect } from "react";
import { BUSINESS, LOGO } from "../utils/business";

const DEFAULT_TITLE = `${BUSINESS.name} | Produk Aluminium & Material Konstruksi Purwokerto`;

function upsert(selector, create, apply) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement(create);
    document.head.appendChild(el);
  }
  apply(el);
}
const meta = (attr, key, content) =>
  upsert(`meta[${attr}="${key}"]`, "meta", (el) => {
    el.setAttribute(attr, key);
    el.setAttribute("content", content);
  });

// Mengatur title, description, canonical, Open Graph, robots, dan JSON-LD untuk halaman aktif.
export function usePageMeta({ title, description, image, type = "website", noindex = false, jsonLd }) {
  const ld = jsonLd ? JSON.stringify(jsonLd) : "";
  useEffect(() => {
    const fullTitle = title ? `${title} | ${BUSINESS.name}` : DEFAULT_TITLE;
    const url = window.location.origin + window.location.pathname;
    const img = new URL(image || LOGO.og, window.location.origin).href;

    document.title = fullTitle;
    if (description) {
      meta("name", "description", description);
      meta("property", "og:description", description);
    }
    meta("property", "og:title", fullTitle);
    meta("property", "og:type", type);
    meta("property", "og:url", url);
    meta("property", "og:site_name", BUSINESS.name);
    meta("property", "og:locale", "id_ID");
    meta("property", "og:image", img);
    meta("name", "twitter:card", "summary_large_image");
    meta("name", "twitter:title", fullTitle);
    if (description) meta("name", "twitter:description", description);
    meta("name", "twitter:image", img);
    upsert('link[rel="canonical"]', "link", (el) => {
      el.setAttribute("rel", "canonical");
      el.setAttribute("href", url);
    });
    if (noindex) meta("name", "robots", "noindex");
    else document.head.querySelector('meta[name="robots"]')?.remove();

    const old = document.getElementById("page-jsonld");
    if (old) old.remove();
    if (ld) {
      const s = document.createElement("script");
      s.type = "application/ld+json";
      s.id = "page-jsonld";
      s.textContent = ld;
      document.head.appendChild(s);
    }
  }, [title, description, image, type, noindex, ld]);
}

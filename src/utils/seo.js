import { BUSINESS, LOGO } from "./business";

// Data terstruktur LocalBusiness. Hanya berisi data yang sudah pasti (nama, telepon, alamat).
// Koordinat, jam buka, email, dan rating sengaja tidak dimasukkan.
export function localBusinessJsonLd() {
  const origin = window.location.origin;
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: BUSINESS.name,
    url: origin,
    logo: origin + LOGO.og,
    image: origin + LOGO.og,
    telephone: `+${BUSINESS.whatsapp}`,
    description: "Penjualan produk aluminium dan material konstruksi di Purwokerto.",
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS.street,
      addressLocality: BUSINESS.district,
      addressRegion: BUSINESS.region,
      addressCountry: BUSINESS.country,
    },
    areaServed: BUSINESS.regency,
    ...(BUSINESS.email && { email: BUSINESS.email }),
  };
}

// SATU-SATUNYA sumber data bisnis. Semua halaman, tombol WhatsApp, SEO, dan data terstruktur
// membaca dari sini. Nilai null = belum ada data resmi; barisnya disembunyikan di website
// dan TIDAK dimasukkan ke data terstruktur SEO.
const street = "Jalan Jenderal Sudirman";
const district = "Purwokerto Timur";
const regency = "Banyumas";
const region = "Jawa Tengah";

export const BUSINESS = {
  name: "Surya Aluminium Nusantara",
  phoneDisplay: "0821-3412-3775",
  whatsapp: "6282134123775", // format internasional untuk wa.me (tanpa +, tanpa 0 di depan)
  city: "Purwokerto",
  street,
  district,
  regency,
  region,
  country: "ID",
  address: `${street}, ${district}, ${regency}, ${region}`,
  // Tautan peta berdasarkan teks alamat (tanpa koordinat). Titik pastinya perlu dicek pemilik toko.
  mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${street}, ${district}, ${regency}, ${region}, Indonesia`,
  )}`,
  email: null,
  hours: null,
};

export const LOGO = {
  mark: "/images/logo/surya-aluminium-mark.svg",
  full: "/images/logo/surya-aluminium-logo.svg",
  fullLight: "/images/logo/surya-aluminium-logo-light.svg",
  og: "/images/logo/surya-aluminium-og.png",
};

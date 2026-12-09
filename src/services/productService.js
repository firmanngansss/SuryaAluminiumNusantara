// DATA SEMENTARA (placeholder dari desain Figma).
// Di fase 3-4 file ini diganti dengan query Supabase; komponen UI tidak perlu berubah.
export const categories = [
  { name: "Profil Aluminium", slug: "profil-aluminium" },
  { name: "Aksesori", slug: "aksesori" },
  { name: "Material Konstruksi", slug: "material-konstruksi" },
];

const rows = [
  [0, "PA-01", "Placeholder untuk deskripsi singkat produk aluminium dan kegunaannya."],
  [0, "PA-02", "Placeholder untuk informasi jenis profil, finishing, dan aplikasi produk."],
  [1, "AK-01", "Placeholder untuk deskripsi aksesori pendukung kebutuhan konstruksi."],
  [2, "MK-01", "Placeholder untuk informasi material dan rekomendasi penggunaannya."],
  [1, "AK-02", "Placeholder untuk detail singkat kompatibilitas dan pilihan produk."],
  [2, "MK-02", "Placeholder untuk informasi material konstruksi yang tersedia."],
];

const products = rows.map(([category, code, description], index) => ({
  id: index + 1,
  slug: `produk-aluminium-0${index + 1}`,
  name: `Produk Aluminium 0${index + 1}`,
  category: categories[category],
  code,
  description,
  specifications: {
    Material: "[Placeholder]",
    Ukuran: "[Placeholder]",
    Finishing: "[Placeholder]",
    Variasi: "[Placeholder]",
  },
}));

export async function getProducts() {
  return products;
}

// KATALOG PRODUK — edit file ini untuk menambah/mengubah produk.
//
// Properti:
//   id            angka unik
//   name          nama produk (juga dipakai untuk alamat halaman, mis. "produk-aluminium-01")
//   category      nama kategori; kategori baru otomatis muncul di filter
//   image         foto utama, mis. "/images/products/nama-file.webp" (isi null jika belum ada)
//   gallery       (opsional) foto tambahan, mis. ["/images/products/nama-file-2.webp"]
//   description   deskripsi singkat
//   specifications (opsional) pasangan label: isi, mis. { Material: "...", Ukuran: "..." }
//   featured      (opsional) true = tampil di "Produk Pilihan" pada Beranda
//   code          (opsional) kode produk
//
// Semua isi di bawah ini masih PLACEHOLDER dari desain. Ganti dengan data resmi.
const placeholderSpecs = {
  Material: "[Placeholder]",
  Ukuran: "[Placeholder]",
  Finishing: "[Placeholder]",
  Variasi: "[Placeholder]",
};

export const products = [
  {
    id: 1,
    name: "Produk Aluminium 01",
    category: "Profil Aluminium",
    code: "PA-01",
    image: null,
    description: "Placeholder untuk deskripsi singkat produk aluminium dan kegunaannya.",
    specifications: placeholderSpecs,
    featured: true,
  },
  {
    id: 2,
    name: "Produk Aluminium 02",
    category: "Profil Aluminium",
    code: "PA-02",
    image: null,
    description: "Placeholder untuk informasi jenis profil, finishing, dan aplikasi produk.",
    specifications: placeholderSpecs,
    featured: true,
  },
  {
    id: 3,
    name: "Produk Aluminium 03",
    category: "Aksesori",
    code: "AK-01",
    image: null,
    description: "Placeholder untuk deskripsi aksesori pendukung kebutuhan konstruksi.",
    specifications: placeholderSpecs,
    featured: true,
  },
  {
    id: 4,
    name: "Produk Aluminium 04",
    category: "Material Konstruksi",
    code: "MK-01",
    image: null,
    description: "Placeholder untuk informasi material dan rekomendasi penggunaannya.",
    specifications: placeholderSpecs,
  },
  {
    id: 5,
    name: "Produk Aluminium 05",
    category: "Aksesori",
    code: "AK-02",
    image: null,
    description: "Placeholder untuk detail singkat kompatibilitas dan pilihan produk.",
    specifications: placeholderSpecs,
  },
  {
    id: 6,
    name: "Produk Aluminium 06",
    category: "Material Konstruksi",
    code: "MK-02",
    image: null,
    description: "Placeholder untuk informasi material konstruksi yang tersedia.",
    specifications: placeholderSpecs,
  },
];

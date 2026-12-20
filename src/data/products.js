// KATALOG PRODUK — edit file ini untuk menambah/mengubah produk.
//
// Properti:
//   id            angka unik
//   name          nama produk (juga dipakai untuk alamat halaman, mis. "profil-kusen-jendela-pintu")
//   category      nama kategori; kategori baru otomatis muncul di filter
//   image         foto utama, mis. "/images/products/nama-file.webp" (isi null jika belum ada)
//   gallery       (opsional) foto tambahan, mis. ["/images/products/nama-file-2.webp"]
//   description   deskripsi singkat
//   specifications (opsional) pasangan label: isi, mis. { Material: "...", Ukuran: "..." }
//   featured      (opsional) true = tampil di "Produk Pilihan" pada Beranda
//   code          (opsional) kode produk
//
// ISI DI BAWAH adalah katalog UMUM (jenis produk aluminium yang lazim dijual), bukan data resmi
// Surya Aluminium Nusantara: tanpa ukuran, harga, maupun klaim stok. Hapus produk yang tidak dijual,
// tambahkan yang ada, lalu isi ukuran/finishing asli dan foto produk sendiri.
// Foto produk: simpan di public/images/products/ (disarankan .webp, mis. profil-kusen-aluminium.webp),
// lalu isi image: "/images/products/profil-kusen-aluminium.webp". Selama image null, situs menampilkan
// ilustrasi pengganti (bukan foto produk asli).
// Fakta paduan 6063 (kusen, pintu, jendela; hasil anodize baik; temper T5/T6) merujuk ke Hydro:
// https://integration.hydro.com/en/global/aluminium/products/extruded-profiles/alloys-for-extruded-profiles/6063-alloy/
export const products = [
  {
    id: 1,
    name: "Profil Kusen Jendela & Pintu",
    category: "Profil Aluminium",
    code: "PA-01",
    image: null,
    description: "Profil aluminium untuk rangka kusen jendela dan pintu. Ringan, tahan karat, dan mudah dikombinasikan dengan kaca.",
    specifications: {
      "Material": "Paduan aluminium (umumnya seri 6063)",
      "Penggunaan": "Kusen jendela dan pintu",
      "Finishing": "Pilihan umum: mill finish, anodize, powder coating",
      "Ukuran & stok": "Hubungi kami via WhatsApp",
    },
    featured: true,
  },
  {
    id: 2,
    name: "Profil Sliding (Jendela & Pintu Geser)",
    category: "Profil Aluminium",
    code: "PA-02",
    image: null,
    description: "Profil untuk sistem jendela dan pintu geser, dengan jalur rel untuk roda dan kaca. Cocok untuk ruang dengan bukaan terbatas.",
    specifications: {
      "Material": "Paduan aluminium (umumnya seri 6063)",
      "Penggunaan": "Jendela dan pintu geser",
      "Finishing": "Pilihan umum: mill finish, anodize, powder coating",
      "Ukuran & stok": "Hubungi kami via WhatsApp",
    },
    featured: true,
  },
  {
    id: 3,
    name: "Aluminium Hollow",
    category: "Profil Aluminium",
    code: "PA-03",
    image: null,
    description: "Profil berongga berpenampang kotak atau persegi panjang untuk rangka partisi, kanopi ringan, etalase, dan furnitur.",
    specifications: {
      "Material": "Paduan aluminium (umumnya seri 6063)",
      "Penggunaan": "Rangka partisi, etalase, furnitur",
      "Finishing": "Pilihan umum: mill finish, anodize, powder coating",
      "Ukuran & stok": "Hubungi kami via WhatsApp",
    },
  },
  {
    id: 4,
    name: "Aluminium Siku (Angle)",
    category: "Profil Aluminium",
    code: "PA-04",
    image: null,
    description: "Profil berpenampang L untuk sambungan, penguat sudut, list, dan pelindung tepi pada pekerjaan konstruksi dan interior.",
    specifications: {
      "Material": "Paduan aluminium (umumnya seri 6063)",
      "Penggunaan": "Penguat sudut, list, pelindung tepi",
      "Finishing": "Pilihan umum: mill finish, anodize",
      "Ukuran & stok": "Hubungi kami via WhatsApp",
    },
  },
  {
    id: 5,
    name: "Handle & Kunci Pintu/Jendela",
    category: "Aksesori",
    code: "AK-01",
    image: null,
    description: "Perlengkapan pembuka dan pengunci untuk pintu dan jendela aluminium. Pilih sesuai jenis profil dan model bukaan.",
    specifications: {
      "Material": "Sesuai jenis produk",
      "Penggunaan": "Pintu dan jendela aluminium",
      "Finishing": "Konfirmasi model dan warna via WhatsApp",
      "Ukuran & stok": "Hubungi kami via WhatsApp",
    },
    featured: true,
  },
  {
    id: 6,
    name: "Engsel & Roda Geser (Roller)",
    category: "Aksesori",
    code: "AK-02",
    image: null,
    description: "Komponen penggerak untuk daun pintu dan jendela, berupa engsel untuk sistem ayun dan roda geser untuk sistem sliding.",
    specifications: {
      "Material": "Sesuai jenis produk",
      "Penggunaan": "Pintu dan jendela ayun atau geser",
      "Finishing": "Konfirmasi model via WhatsApp",
      "Ukuran & stok": "Hubungi kami via WhatsApp",
    },
  },
  {
    id: 7,
    name: "Karet Kaca & Sealant",
    category: "Aksesori",
    code: "AK-03",
    image: null,
    description: "Pelengkap pemasangan kaca pada rangka aluminium untuk merapatkan sambungan dan membantu menahan air dan debu.",
    specifications: {
      "Material": "Karet dan sealant",
      "Penggunaan": "Pemasangan kaca pada rangka aluminium",
      "Finishing": "Konfirmasi jenis dan warna via WhatsApp",
      "Ukuran & stok": "Hubungi kami via WhatsApp",
    },
  },
  {
    id: 8,
    name: "Plat Aluminium",
    category: "Material Konstruksi",
    code: "MK-01",
    image: null,
    description: "Lembaran aluminium untuk pelapis, lapisan dinding luar, talang, dan pekerjaan fabrikasi yang membutuhkan material ringan.",
    specifications: {
      "Material": "Aluminium lembaran",
      "Penggunaan": "Pelapis, fabrikasi, pekerjaan plat",
      "Finishing": "Konfirmasi ketebalan dan jenis via WhatsApp",
      "Ukuran & stok": "Hubungi kami via WhatsApp",
    },
  },
  {
    id: 9,
    name: "Aluminium Composite Panel (ACP)",
    category: "Material Konstruksi",
    code: "MK-02",
    image: null,
    description: "Panel komposit dua lapisan aluminium dengan inti di tengahnya, umum dipakai untuk fasad, plafon, papan nama, dan list bangunan.",
    specifications: {
      "Material": "Lapisan aluminium dengan inti komposit",
      "Penggunaan": "Fasad, plafon, papan nama",
      "Finishing": "Konfirmasi warna dan ketebalan via WhatsApp",
      "Ukuran & stok": "Hubungi kami via WhatsApp",
    },
  },
];

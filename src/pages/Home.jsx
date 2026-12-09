import { ArrowRight, Building2, Check, ChevronRight, Layers, Phone, ShieldCheck, Truck, Users } from "lucide-react";
import { Link } from "react-router-dom";
import Advantages from "../components/Advantages";
import Button from "../components/Button";
import ProductCard from "../components/ProductCard";
import SectionTitle from "../components/SectionTitle";
import WhatsAppCta from "../components/WhatsAppCta";
import { categories, getFeaturedProducts } from "../data/catalog";
import { usePageMeta } from "../hooks/usePageMeta";
import { HERO_IMAGE } from "../utils/assets";
import { BUSINESS } from "../utils/business";

const trust = [
  [Layers, "Pilihan Produk", "Beragam kebutuhan material"],
  [ShieldCheck, "Kualitas Terjaga", "Produk pilihan untuk proyek"],
  [Users, "Konsultasi Responsif", "Membantu kebutuhan Anda"],
  [Truck, "Layanan Pengiriman", "Informasi area menyusul"],
];

export default function Home() {
  usePageMeta({
    description:
      "Central Aluminium Purwokerto menyediakan produk aluminium dan kebutuhan material konstruksi untuk proyek Anda. Lihat katalog dan konsultasikan via WhatsApp.",
    image: HERO_IMAGE,
    // Hanya data yang sudah pasti; alamat, jam buka, dan rating sengaja tidak dimasukkan.
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      name: BUSINESS.name,
      telephone: `+${BUSINESS.whatsapp}`,
      areaServed: BUSINESS.city,
    },
  });

  return (
    <>
      <section className="hero">
        <img src={HERO_IMAGE} alt="Susunan profil aluminium di area penyimpanan modern" fetchPriority="high" />
        <div className="hero-shade" />
        <div className="container hero-content">
          <div className="hero-copy">
            <div className="hero-tag">
              <span /> Partner Material Aluminium Tepercaya
            </div>
            <h1>
              Material Berkualitas.
              <br />
              <em>Proyek Lebih Pasti.</em>
            </h1>
            <p>
              Central Aluminium Purwokerto menyediakan beragam produk aluminium dan kebutuhan material
              konstruksi untuk mendukung proyek Anda.
            </p>
            <div className="hero-actions">
              <Button to="/products">
                Lihat Katalog Produk <ArrowRight size={18} />
              </Button>
              <Button variant="secondary" to="/contact">
                <Phone size={18} /> Hubungi Kami
              </Button>
            </div>
          </div>
          <div className="hero-note">
            <div>
              <strong>Solusi</strong>
              <span>Untuk kebutuhan proyek dan konstruksi</span>
            </div>
            <Building2 size={34} />
          </div>
        </div>
      </section>

      <section className="trust-strip">
        <div className="container trust-grid">
          {trust.map(([Icon, title, desc]) => (
            <div className="trust-item" key={title}>
              <Icon size={20} />
              <div>
                <strong>{title}</strong>
                <span>{desc}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section intro-section">
        <div className="container split">
          <div className="intro-image">
            <div className="metal-frame">
              <div />
              <div />
              <div />
              <div />
            </div>
            <div className="image-badge">
              <strong>CA</strong>
              <span>
                Central Aluminium
                <br />
                Purwokerto
              </span>
            </div>
          </div>
          <div className="intro-copy">
            <SectionTitle eyebrow="Tentang Kami" title="Mendukung setiap proyek dengan material yang tepat." />
            <p className="lead">
              Central Aluminium Purwokerto adalah usaha yang bergerak di bidang penjualan produk aluminium dan
              kebutuhan material konstruksi.
            </p>
            <p>
              Informasi lengkap mengenai profil, pengalaman, dan cakupan layanan perusahaan akan ditambahkan
              setelah data tersedia.
            </p>
            <div className="check-grid">
              {["Pilihan produk beragam", "Konsultasi kebutuhan", "Fokus pada kualitas", "Pelayanan profesional"].map((x) => (
                <span key={x}>
                  <i>
                    <Check size={14} />
                  </i>
                  {x}
                </span>
              ))}
            </div>
            <Button variant="secondary" to="/about">
              Kenali Kami Lebih Dekat <ArrowRight size={18} />
            </Button>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionTitle eyebrow="Kategori Produk" title="Pilih sesuai kebutuhan proyek." center />
          <div className="category-grid">
            {categories.map((c) => (
              <Link className="category-card" key={c.slug} to={`/products?category=${c.slug}`}>
                {c.name}
                <ChevronRight size={20} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section products-section">
        <div className="container">
          <div className="section-top">
            <SectionTitle
              eyebrow="Produk Pilihan"
              title="Temukan material untuk kebutuhan Anda."
              description="Jelajahi pilihan kategori produk. Detail nama, ukuran, dan ketersediaan akan diperbarui sesuai data perusahaan."
            />
            <Link className="text-link" to="/products">
              Lihat Semua Produk <ArrowRight size={18} />
            </Link>
          </div>
          <div className="product-grid">
            {getFeaturedProducts(3).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      <Advantages />
      <WhatsAppCta />
    </>
  );
}

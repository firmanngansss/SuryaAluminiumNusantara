import { ArrowRight, Building2, Check, ChevronRight, Layers, MapPin, MessageCircle, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import Advantages from "../components/Advantages";
import Button from "../components/Button";
import ProductCard from "../components/ProductCard";
import SectionTitle from "../components/SectionTitle";
import WhatsAppCta from "../components/WhatsAppCta";
import { categories, getFeaturedProducts } from "../data/catalog";
import { usePageMeta } from "../hooks/usePageMeta";
import { HERO_IMAGE } from "../utils/assets";
import { BUSINESS, LOGO } from "../utils/business";
import { localBusinessJsonLd } from "../utils/seo";

const trust = [
  [Layers, "Pilihan Produk", "Aluminium dan material konstruksi"],
  [MapPin, "Lokasi Toko", `${BUSINESS.district}, ${BUSINESS.regency}`],
  [MessageCircle, "Konsultasi WhatsApp", "Tanyakan produk yang Anda cari"],
  [Phone, "Telepon / WhatsApp", BUSINESS.phoneDisplay],
];

export default function Home() {
  usePageMeta({
    description:
      `${BUSINESS.name} menyediakan produk aluminium dan kebutuhan material konstruksi di ${BUSINESS.district}, ${BUSINESS.regency}. Lihat katalog dan konsultasikan via WhatsApp.`,
    jsonLd: localBusinessJsonLd(),
  });

  return (
    <>
      <section className="hero">
        <img src={HERO_IMAGE} alt="Susunan profil aluminium di area penyimpanan modern" fetchPriority="high" />
        <div className="hero-shade" />
        <div className="container hero-content">
          <div className="hero-copy">
            <div className="hero-tag">
              <span /> Aluminium &amp; Material Konstruksi
            </div>
            <h1>
              Kebutuhan Aluminium
              <br />
              <em>Untuk Proyek Anda.</em>
            </h1>
            <p>
              {BUSINESS.name} menyediakan produk aluminium dan kebutuhan material konstruksi di{" "}
              {BUSINESS.district}, {BUSINESS.regency}. Konsultasikan kebutuhan Anda langsung via WhatsApp.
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
              <img src={LOGO.mark} alt="" width="44" height="44" />
              <span>
                Surya Aluminium
                <br />
                Nusantara
              </span>
            </div>
          </div>
          <div className="intro-copy">
            <SectionTitle eyebrow="Tentang Kami" title="Mendukung setiap proyek dengan material yang tepat." />
            <p className="lead">
              {BUSINESS.name} adalah usaha yang bergerak di bidang penjualan produk aluminium dan kebutuhan
              material konstruksi, berlokasi di {BUSINESS.street}, {BUSINESS.district}, {BUSINESS.regency}.
            </p>
            <p>
              Hubungi kami melalui WhatsApp untuk menanyakan produk, ketersediaan, dan kebutuhan proyek Anda.
            </p>
            <div className="check-grid">
              {["Pilihan produk beragam", "Konsultasi kebutuhan", "Informasi lewat WhatsApp", "Toko di Purwokerto Timur"].map((x) => (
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
              description="Jelajahi pilihan kategori produk. Tanyakan ukuran dan ketersediaan langsung via WhatsApp."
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

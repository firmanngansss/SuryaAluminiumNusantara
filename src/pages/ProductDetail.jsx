import { ChevronRight, Phone } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Button from "../components/Button";
import ProductCard from "../components/ProductCard";
import ProductImage from "../components/ProductImage";
import SectionTitle from "../components/SectionTitle";
import { Message } from "../components/States";
import { getProductBySlug, getRelatedProducts } from "../data/catalog";
import { usePageMeta } from "../hooks/usePageMeta";
import { assetUrl } from "../utils/assets";
import { BUSINESS } from "../utils/business";
import { productMessage, whatsappUrl } from "../utils/whatsapp";

export default function ProductDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const product = getProductBySlug(slug);
  const [shot, setShot] = useState(0);
  useEffect(() => setShot(0), [slug]);
  usePageMeta(
    product
      ? {
          title: `${product.name} - ${product.category}`,
          description: `${product.name} (${product.category}) di ${BUSINESS.name}, ${BUSINESS.city}. Konsultasikan harga, spesifikasi, dan ketersediaan via WhatsApp.`,
          image: product.image ? assetUrl(product.image) : undefined,
          jsonLd: {
            "@context": "https://schema.org",
            "@type": "Product",
            name: product.name,
            category: product.category,
            ...(product.image && { image: new URL(assetUrl(product.image), window.location.origin).href }),
          },
        }
      : { title: "Produk Tidak Ditemukan", noindex: true },
  );

  if (!product)
    return (
      <section className="section">
        <div className="container">
          <Message title="Produk tidak ditemukan" text="Produk ini tidak tersedia." action="Kembali ke Katalog" onAction={() => navigate("/products")} />
        </div>
      </section>
    );

  // Foto dari data produk; jika belum ada, tampilkan 3 ilustrasi sementara sesuai desain.
  const photos = [product.image, ...product.gallery].filter(Boolean);
  const gallery = photos.length
    ? photos.map((src) => ({ src }))
    : [0, 1, 2].map((i) => ({ index: product.id - 1 + i }));
  const current = gallery[Math.min(shot, gallery.length - 1)];
  const alt = `${product.name} - ${product.category}`;
  const related = getRelatedProducts(product);

  return (
    <>
      <section className="detail-breadcrumb">
        <div className="container">
          <Link to="/products">Produk</Link>
          <ChevronRight size={14} />
          <span>{product.name}</span>
        </div>
      </section>
      <section className="section detail-section">
        <div className="container detail-grid">
          <div className="detail-gallery">
            <ProductImage src={current.src} alt={alt} index={current.index} priority />
            {gallery.length > 1 && (
              <div className="thumbs">
                {gallery.map((item, i) => (
                  <button
                    key={item.src ?? item.index}
                    className={i === shot ? "active" : ""}
                    onClick={() => setShot(i)}
                    aria-label={`Tampilkan gambar ${i + 1}`}
                  >
                    <ProductImage src={item.src} alt={`${alt} - gambar ${i + 1}`} index={item.index} compact />
                  </button>
                ))}
              </div>
            )}
          </div>
          <div className="detail-copy">
            <div className="eyebrow">
              <span />
              {product.category}
            </div>
            <h1>{product.name}</h1>
            {product.code && <p className="detail-code">Kode produk: {product.code}</p>}
            <p className="lead">{product.description}</p>
            <div className="info-alert">
              <Phone size={20} />
              <span>Harga dan ketersediaan produk dapat dikonsultasikan langsung dengan tim kami.</span>
            </div>
            <Button href={whatsappUrl(productMessage(product.name))} className="detail-cta">
              <Phone size={19} /> Konsultasi Harga via WhatsApp
            </Button>
            {product.specifications && (
              <div className="spec-box">
                <h3>Spesifikasi Produk</h3>
                {Object.entries(product.specifications).map(([label, value]) => (
                  <div key={label}>
                    <span>{label}</span>
                    <strong>{value}</strong>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
      {related.length > 0 && (
        <section className="section related-section">
          <div className="container">
            <SectionTitle eyebrow="Produk Terkait" title="Lihat juga produk sekategori." />
            <div className="product-grid">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
      <section className="section detail-note">
        <div className="container">
          <SectionTitle eyebrow="Informasi Produk" title="Butuh ukuran atau spesifikasi tertentu?" />
          <p>
            Tim kami siap membantu memeriksa pilihan produk sesuai kebutuhan proyek Anda. Informasi spesifikasi
            akan dilengkapi setelah data resmi tersedia.
          </p>
        </div>
      </section>
    </>
  );
}

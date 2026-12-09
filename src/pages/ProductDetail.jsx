import { ChevronRight, Phone } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Button from "../components/Button";
import ProductCard from "../components/ProductCard";
import ProductVisual from "../components/ProductVisual";
import SectionTitle from "../components/SectionTitle";
import { LoadingGrid, Message } from "../components/States";
import { usePageTitle } from "../hooks/usePageTitle";
import { useProducts } from "../hooks/useProducts";
import { productMessage, whatsappUrl } from "../utils/whatsapp";

export default function ProductDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { products, loading, error, retry } = useProducts();
  const product = products.find((p) => p.slug === slug);
  const [shot, setShot] = useState(0);
  useEffect(() => setShot(0), [slug]);
  usePageTitle(product ? `${product.name} - ${product.category.name}` : "Detail Produk");

  if (loading || error || !product)
    return (
      <section className="section">
        <div className="container">
          {loading ? (
            <LoadingGrid />
          ) : error ? (
            <Message title="Produk gagal dimuat" text="Periksa koneksi Anda." action="Coba Lagi" onAction={retry} />
          ) : (
            <Message title="Produk tidak ditemukan" text="Produk ini tidak tersedia." action="Kembali ke Katalog" onAction={() => navigate("/products")} />
          )}
        </div>
      </section>
    );

  const first = product.id - 1;
  const gallery = [first, first + 1, first + 2];
  const related = products
    .filter((p) => p.category.slug === product.category.slug && p.id !== product.id)
    .slice(0, 3);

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
            <ProductVisual index={gallery[shot]} />
            <div className="thumbs">
              {gallery.map((index, i) => (
                <button
                  key={index}
                  className={i === shot ? "active" : ""}
                  onClick={() => setShot(i)}
                  aria-label={`Tampilkan gambar ${i + 1}`}
                >
                  <ProductVisual index={index} compact />
                </button>
              ))}
            </div>
          </div>
          <div className="detail-copy">
            <div className="eyebrow">
              <span />
              {product.category.name}
            </div>
            <h1>{product.name}</h1>
            <p className="detail-code">Kode produk: {product.code}</p>
            <p className="lead">{product.description}</p>
            <div className="info-alert">
              <Phone size={20} />
              <span>Harga dan ketersediaan produk dapat dikonsultasikan langsung dengan tim kami.</span>
            </div>
            <Button href={whatsappUrl(productMessage(product.name))} className="detail-cta">
              <Phone size={19} /> Konsultasi Harga via WhatsApp
            </Button>
            <div className="spec-box">
              <h3>Spesifikasi Produk</h3>
              {Object.entries(product.specifications).map(([label, value]) => (
                <div key={label}>
                  <span>{label}</span>
                  <strong>{value}</strong>
                </div>
              ))}
            </div>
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

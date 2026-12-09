import { Search } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import PageHero from "../components/PageHero";
import Pagination from "../components/Pagination";
import ProductCard from "../components/ProductCard";
import { LoadingGrid, Message } from "../components/States";
import WhatsAppCta from "../components/WhatsAppCta";
import { usePageTitle } from "../hooks/usePageTitle";
import { useProducts } from "../hooks/useProducts";
import { categories } from "../services/productService";

const PAGE_SIZE = 9;

export default function Products() {
  usePageTitle("Katalog Produk");
  const { products, loading, error, retry } = useProducts();
  const [params, setParams] = useSearchParams();
  const category = params.get("category") ?? "";
  const search = params.get("q") ?? "";

  const filtered = products.filter(
    (p) =>
      (!category || p.category.slug === category) &&
      p.name.toLowerCase().includes(search.trim().toLowerCase()),
  );
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const page = Math.min(Math.max(1, Number.parseInt(params.get("page"), 10) || 1), totalPages);
  const visible = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  // Filter disimpan di URL agar bisa dibagikan; mengganti filter kembali ke halaman 1.
  const update = (key, value) => {
    const next = new URLSearchParams(params);
    if (key !== "page") next.delete("page");
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };

  return (
    <>
      <PageHero
        eyebrow="Katalog Produk"
        title="Material untuk setiap kebutuhan proyek."
        description="Telusuri katalog, gunakan filter, dan hubungi kami untuk informasi produk lebih lanjut."
      />
      <section className="section catalog-section">
        <div className="container">
          <div className="catalog-tools">
            <div className="category-tabs">
              {[{ name: "Semua Produk", slug: "" }, ...categories].map((c) => (
                <button
                  key={c.slug}
                  className={category === c.slug ? "active" : ""}
                  aria-pressed={category === c.slug}
                  onClick={() => update("category", c.slug)}
                >
                  {c.name}
                </button>
              ))}
            </div>
            <label className="search-box">
              <Search size={19} />
              <input
                value={search}
                onChange={(e) => update("q", e.target.value)}
                placeholder="Cari produk..."
                aria-label="Cari produk"
                maxLength={80}
              />
            </label>
          </div>
          <div className="result-count">
            <strong>{filtered.length}</strong> produk ditemukan <span>•</span> Data produk masih berupa placeholder
          </div>
          {loading ? (
            <LoadingGrid />
          ) : error ? (
            <Message title="Produk gagal dimuat" text="Periksa koneksi Anda." action="Coba Lagi" onAction={retry} />
          ) : visible.length ? (
            <>
              <div className="product-grid">
                {visible.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
              <Pagination page={page} total={totalPages} onChange={(n) => update("page", String(n))} />
            </>
          ) : (
            <Message
              icon={Search}
              title="Produk tidak ditemukan"
              text="Coba kata kunci lain atau pilih kategori berbeda."
              action="Reset Pencarian"
              onAction={() => setParams({}, { replace: true })}
            />
          )}
        </div>
      </section>
      <WhatsAppCta />
    </>
  );
}

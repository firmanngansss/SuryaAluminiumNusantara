import { FormEvent, ReactNode, useEffect, useMemo, useState } from "react";

type Page = "home" | "about" | "products" | "contact";
type Product = {
  id: number;
  name: string;
  category: string;
  description: string;
  code: string;
};

const products: Product[] = [
  {
    id: 1,
    name: "Produk Aluminium 01",
    category: "Profil Aluminium",
    description: "Placeholder untuk deskripsi singkat produk aluminium dan kegunaannya.",
    code: "PA-01",
  },
  {
    id: 2,
    name: "Produk Aluminium 02",
    category: "Profil Aluminium",
    description: "Placeholder untuk informasi jenis profil, finishing, dan aplikasi produk.",
    code: "PA-02",
  },
  {
    id: 3,
    name: "Produk Aluminium 03",
    category: "Aksesori",
    description: "Placeholder untuk deskripsi aksesori pendukung kebutuhan konstruksi.",
    code: "AK-01",
  },
  {
    id: 4,
    name: "Produk Aluminium 04",
    category: "Material Konstruksi",
    description: "Placeholder untuk informasi material dan rekomendasi penggunaannya.",
    code: "MK-01",
  },
  {
    id: 5,
    name: "Produk Aluminium 05",
    category: "Aksesori",
    description: "Placeholder untuk detail singkat kompatibilitas dan pilihan produk.",
    code: "AK-02",
  },
  {
    id: 6,
    name: "Produk Aluminium 06",
    category: "Material Konstruksi",
    description: "Placeholder untuk informasi material konstruksi yang tersedia.",
    code: "MK-02",
  },
];

const categories = ["Semua Produk", "Profil Aluminium", "Aksesori", "Material Konstruksi"];

function Icon({
  name,
  size = 20,
  className = "",
}: {
  name: string;
  size?: number;
  className?: string;
}) {
  const paths: Record<string, ReactNode> = {
    arrow: (
      <>
        <path d="M5 12h14" />
        <path d="m13 6 6 6-6 6" />
      </>
    ),
    chevron: <path d="m9 18 6-6-6-6" />,
    check: <path d="m5 12 4 4L19 6" />,
    box: (
      <>
        <path d="m21 8-9 5-9-5" />
        <path d="m3 8 9-5 9 5v8l-9 5-9-5Z" />
        <path d="M12 13v8" />
      </>
    ),
    building: (
      <>
        <path d="M3 21h18" />
        <path d="M6 21V5l6-2v18" />
        <path d="M12 7h6v14" />
        <path d="M8 8h1M8 12h1M8 16h1M15 11h1M15 15h1" />
      </>
    ),
    shield: (
      <>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
    truck: (
      <>
        <path d="M10 17h4V5H2v12h3" />
        <path d="M14 9h4l4 4v4h-3" />
        <circle cx="7.5" cy="17.5" r="2.5" />
        <circle cx="16.5" cy="17.5" r="2.5" />
      </>
    ),
    search: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-4-4" />
      </>
    ),
    phone: (
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3A2 2 0 0 1 9 3.7a12.8 12.8 0 0 0 .7 2.8 2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5 12.8 12.8 0 0 0 2.8.7A2 2 0 0 1 22 16.9Z" />
    ),
    map: (
      <>
        <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
    mail: (
      <>
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-10 6L2 7" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    menu: (
      <>
        <path d="M4 7h16M4 12h16M4 17h16" />
      </>
    ),
    close: (
      <>
        <path d="m6 6 12 12M18 6 6 18" />
      </>
    ),
    layers: (
      <>
        <path d="m12 2 9 5-9 5-9-5 9-5Z" />
        <path d="m3 12 9 5 9-5M3 17l9 5 9-5" />
      </>
    ),
    target: (
      <>
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="12" cy="12" r="1" />
      </>
    ),
    users: (
      <>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" />
      </>
    ),
  };
  return (
    <svg
      aria-hidden="true"
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}

function Logo({ light = false }: { light?: boolean }) {
  return (
    <div className="logo">
      <div className="logo-mark" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <div>
        <strong className={light ? "text-white" : "text-navy"}>CENTRAL ALUMINIUM</strong>
        <small className={light ? "text-silver" : "text-slate"}>PURWOKERTO</small>
      </div>
    </div>
  );
}

function Button({
  children,
  variant = "primary",
  onClick,
  type = "button",
  className = "",
}: {
  children: ReactNode;
  variant?: "primary" | "secondary" | "light";
  onClick?: () => void;
  type?: "button" | "submit";
  className?: string;
}) {
  return (
    <button type={type} onClick={onClick} className={`btn btn-${variant} ${className}`}>
      {children}
    </button>
  );
}

function SectionTitle({
  eyebrow,
  title,
  description,
  center = false,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  center?: boolean;
}) {
  return (
    <div className={`section-heading ${center ? "center" : ""}`}>
      <div className="eyebrow">
        <span />
        {eyebrow}
      </div>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function ProductVisual({ index, compact = false }: { index: number; compact?: boolean }) {
  return (
    <div className={`product-visual product-${(index % 6) + 1} ${compact ? "compact" : ""}`}>
      <div className="profile profile-a" />
      <div className="profile profile-b" />
      <div className="profile profile-c" />
      <span className="visual-label">PRODUCT {String(index + 1).padStart(2, "0")}</span>
    </div>
  );
}

function Header({ page, navigate }: { page: Page; navigate: (p: Page) => void }) {
  const [open, setOpen] = useState(false);
  const links: [Page, string][] = [
    ["home", "Beranda"],
    ["about", "Tentang Kami"],
    ["products", "Produk"],
    ["contact", "Kontak"],
  ];
  const go = (p: Page) => {
    navigate(p);
    setOpen(false);
  };
  return (
    <>
      <div className="topbar">
        <div className="container topbar-inner">
          <span>Solusi material aluminium untuk kebutuhan Anda</span>
          <div>
            <span>
              <Icon name="map" size={14} /> Purwokerto, Jawa Tengah
            </span>
            <span>
              <Icon name="clock" size={14} /> Jam operasional: [Placeholder]
            </span>
          </div>
        </div>
      </div>
      <header className="header">
        <div className="container header-inner">
          <button className="logo-button" onClick={() => go("home")} aria-label="Ke beranda">
            <Logo />
          </button>
          <nav className={open ? "nav open" : "nav"} aria-label="Navigasi utama">
            {links.map(([key, label]) => (
              <button key={key} className={page === key ? "active" : ""} onClick={() => go(key)}>
                {label}
              </button>
            ))}
            <Button onClick={() => go("contact")} className="mobile-contact">
              <Icon name="phone" size={18} /> Konsultasi Sekarang
            </Button>
          </nav>
          <Button onClick={() => go("contact")} className="desktop-contact">
            <Icon name="phone" size={18} /> Konsultasi Sekarang
          </Button>
          <button
            className="menu-button"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Tutup menu" : "Buka menu"}
          >
            <Icon name={open ? "close" : "menu"} size={25} />
          </button>
        </div>
      </header>
    </>
  );
}

function ProductCard({
  product,
  onDetail,
  onConsult,
}: {
  product: Product;
  onDetail: () => void;
  onConsult: () => void;
}) {
  return (
    <article className="product-card">
      <ProductVisual index={product.id - 1} />
      <div className="product-info">
        <div className="product-meta">
          <span>{product.category}</span>
          <small>{product.code}</small>
        </div>
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <div className="product-actions">
          <button onClick={onDetail}>
            Lihat Detail <Icon name="arrow" size={17} />
          </button>
          <button
            className="icon-button"
            onClick={onConsult}
            aria-label={`Konsultasi ${product.name}`}
          >
            <Icon name="phone" size={18} />
          </button>
        </div>
      </div>
    </article>
  );
}

function WhatsAppCta({ navigate }: { navigate: (p: Page) => void }) {
  return (
    <section className="cta-band">
      <div className="container cta-inner">
        <div className="cta-icon">
          <Icon name="phone" size={28} />
        </div>
        <div>
          <span>BUTUH BANTUAN MEMILIH PRODUK?</span>
          <h2>Konsultasikan kebutuhan material Anda dengan tim kami.</h2>
          <p>
            Kami siap membantu Anda menemukan pilihan produk yang sesuai dengan kebutuhan proyek.
          </p>
        </div>
        <Button variant="light" onClick={() => navigate("contact")}>
          Hubungi via WhatsApp <Icon name="arrow" size={18} />
        </Button>
      </div>
    </section>
  );
}

function HomePage({
  navigate,
  detail,
}: {
  navigate: (p: Page) => void;
  detail: (p: Product) => void;
}) {
  return (
    <>
      <section className="hero">
        <img
          src="/assets/aluminium-hero.png"
          alt="Susunan profil aluminium di area penyimpanan modern"
        />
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
              Central Aluminium Purwokerto menyediakan beragam produk aluminium dan kebutuhan
              material konstruksi untuk mendukung proyek Anda.
            </p>
            <div className="hero-actions">
              <Button onClick={() => navigate("products")}>
                Lihat Katalog Produk <Icon name="arrow" size={18} />
              </Button>
              <Button variant="secondary" onClick={() => navigate("contact")}>
                <Icon name="phone" size={18} /> Hubungi Kami
              </Button>
            </div>
          </div>
          <div className="hero-note">
            <div>
              <strong>Solusi</strong>
              <span>Untuk kebutuhan proyek dan konstruksi</span>
            </div>
            <Icon name="building" size={34} />
          </div>
        </div>
      </section>

      <section className="trust-strip">
        <div className="container trust-grid">
          {[
            ["layers", "Pilihan Produk", "Beragam kebutuhan material"],
            ["shield", "Kualitas Terjaga", "Produk pilihan untuk proyek"],
            ["users", "Konsultasi Responsif", "Membantu kebutuhan Anda"],
            ["truck", "Layanan Pengiriman", "Informasi area menyusul"],
          ].map(([icon, title, desc]) => (
            <div className="trust-item" key={title}>
              <Icon name={icon} />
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
            <SectionTitle
              eyebrow="Tentang Kami"
              title="Mendukung setiap proyek dengan material yang tepat."
            />
            <p className="lead">
              Central Aluminium Purwokerto adalah usaha yang bergerak di bidang penjualan produk
              aluminium dan kebutuhan material konstruksi.
            </p>
            <p>
              Informasi lengkap mengenai profil, pengalaman, dan cakupan layanan perusahaan akan
              ditambahkan setelah data tersedia.
            </p>
            <div className="check-grid">
              {[
                "Pilihan produk beragam",
                "Konsultasi kebutuhan",
                "Fokus pada kualitas",
                "Pelayanan profesional",
              ].map((x) => (
                <span key={x}>
                  <i>
                    <Icon name="check" size={14} />
                  </i>
                  {x}
                </span>
              ))}
            </div>
            <Button variant="secondary" onClick={() => navigate("about")}>
              Kenali Kami Lebih Dekat <Icon name="arrow" size={18} />
            </Button>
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
            <button className="text-link" onClick={() => navigate("products")}>
              Lihat Semua Produk <Icon name="arrow" size={18} />
            </button>
          </div>
          <div className="product-grid">
            {products.slice(0, 3).map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                onDetail={() => detail(p)}
                onConsult={() => navigate("contact")}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section why-section">
        <div className="container">
          <SectionTitle
            eyebrow="Mengapa Memilih Kami"
            title="Partner yang memahami kebutuhan material Anda."
            description="Kami mengutamakan pengalaman yang mudah, informatif, dan profesional sejak konsultasi hingga pemilihan produk."
            center
          />
          <div className="why-grid">
            {[
              [
                "box",
                "Produk Terpilih",
                "Pilihan produk untuk berbagai kebutuhan proyek dan konstruksi.",
              ],
              [
                "target",
                "Solusi Tepat Guna",
                "Konsultasi untuk membantu menemukan material yang sesuai.",
              ],
              [
                "shield",
                "Layanan Profesional",
                "Komunikasi yang jelas dan pelayanan yang dapat diandalkan.",
              ],
            ].map(([icon, title, desc], i) => (
              <div className="why-card" key={title}>
                <span className="why-number">0{i + 1}</span>
                <div className="why-icon">
                  <Icon name={icon} size={28} />
                </div>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <WhatsAppCta navigate={navigate} />
    </>
  );
}

function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="page-hero">
      <div className="page-lines" />
      <div className="container">
        <div className="eyebrow light">
          <span />
          {eyebrow}
        </div>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </section>
  );
}

function AboutPage({ navigate }: { navigate: (p: Page) => void }) {
  return (
    <>
      <PageHero
        eyebrow="Profil Perusahaan"
        title="Tentang Central Aluminium"
        description="Mengenal lebih dekat usaha, nilai, dan komitmen pelayanan kami."
      />
      <section className="section">
        <div className="container split about-split">
          <div>
            <SectionTitle
              eyebrow="Siapa Kami"
              title="Solusi material dari Purwokerto untuk kebutuhan Anda."
            />
            <p className="lead">
              Central Aluminium Purwokerto bergerak di bidang penjualan produk aluminium dan
              kebutuhan material konstruksi.
            </p>
            <p>
              Bagian ini disiapkan untuk profil perusahaan, sejarah usaha, area layanan, dan
              informasi legal yang akan ditambahkan setelah data resmi tersedia.
            </p>
            <div className="placeholder-note">
              <Icon name="layers" />
              <span>
                <strong>Informasi perusahaan</strong>Konten ini masih menggunakan placeholder dan
                siap diperbarui.
              </span>
            </div>
          </div>
          <div className="about-visual">
            <img src="/assets/aluminium-hero.png" alt="Produk aluminium Central Aluminium" />
            <div className="about-stamp">
              CENTRAL
              <br />
              <strong>ALUMINIUM</strong>
              <br />
              PURWOKERTO
            </div>
          </div>
        </div>
      </section>
      <section className="section vision-section">
        <div className="container vision-grid">
          <div className="vision-card dark">
            <Icon name="target" size={32} />
            <span>VISI</span>
            <h3>Menjadi partner material aluminium yang dapat diandalkan.</h3>
            <p>Placeholder visi perusahaan. Pernyataan resmi akan ditambahkan setelah tersedia.</p>
          </div>
          <div className="vision-card">
            <Icon name="layers" size={32} />
            <span>MISI</span>
            <h3>Memberikan produk dan pelayanan yang relevan bagi pelanggan.</h3>
            <ul>
              <li>Menyediakan pilihan material sesuai kebutuhan.</li>
              <li>Memberikan konsultasi yang jelas dan responsif.</li>
              <li>Menjaga kualitas pengalaman pelanggan.</li>
            </ul>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionTitle
            eyebrow="Nilai Kami"
            title="Prinsip dalam melayani setiap pelanggan."
            center
          />
          <div className="value-grid">
            {[
              ["shield", "Integritas"],
              ["box", "Kualitas"],
              ["users", "Pelayanan"],
              ["target", "Ketepatan"],
            ].map(([i, t]) => (
              <div key={t}>
                <Icon name={i} size={26} />
                <strong>{t}</strong>
                <span>Deskripsi nilai perusahaan akan diperbarui.</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <WhatsAppCta navigate={navigate} />
    </>
  );
}

function CatalogPage({
  navigate,
  detail,
}: {
  navigate: (p: Page) => void;
  detail: (p: Product) => void;
}) {
  const [active, setActive] = useState("Semua Produk");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const filtered = useMemo(
    () =>
      products.filter(
        (p) =>
          (active === "Semua Produk" || p.category === active) &&
          p.name.toLowerCase().includes(search.toLowerCase()),
      ),
    [active, search],
  );
  const choose = (cat: string) => {
    setLoading(true);
    setActive(cat);
    window.setTimeout(() => setLoading(false), 280);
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
              {categories.map((c) => (
                <button className={active === c ? "active" : ""} key={c} onClick={() => choose(c)}>
                  {c}
                </button>
              ))}
            </div>
            <label className="search-box">
              <Icon name="search" size={19} />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Cari produk..."
                aria-label="Cari produk"
              />
            </label>
          </div>
          <div className="result-count">
            <strong>{filtered.length}</strong> produk ditemukan <span>•</span> Data produk masih
            berupa placeholder
          </div>
          {loading ? (
            <div className="product-grid">
              {[1, 2, 3].map((x) => (
                <div className="skeleton" key={x}>
                  <div />
                  <span />
                  <span />
                  <span />
                </div>
              ))}
            </div>
          ) : filtered.length ? (
            <div className="product-grid">
              {filtered.map((p) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  onDetail={() => detail(p)}
                  onConsult={() => navigate("contact")}
                />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <Icon name="search" size={34} />
              <h3>Produk tidak ditemukan</h3>
              <p>Coba kata kunci lain atau pilih kategori berbeda.</p>
              <Button
                variant="secondary"
                onClick={() => {
                  setSearch("");
                  setActive("Semua Produk");
                }}
              >
                Reset Pencarian
              </Button>
            </div>
          )}
        </div>
      </section>
      <WhatsAppCta navigate={navigate} />
    </>
  );
}

function ProductDetail({
  product,
  back,
  consult,
}: {
  product: Product;
  back: () => void;
  consult: () => void;
}) {
  return (
    <>
      <section className="detail-breadcrumb">
        <div className="container">
          <button onClick={back}>Produk</button>
          <Icon name="chevron" size={14} />
          <span>{product.name}</span>
        </div>
      </section>
      <section className="section detail-section">
        <div className="container detail-grid">
          <div className="detail-gallery">
            <ProductVisual index={product.id - 1} />
            <div className="thumbs">
              <button className="active">
                <ProductVisual index={product.id - 1} compact />
              </button>
              <button>
                <ProductVisual index={product.id} compact />
              </button>
              <button>
                <ProductVisual index={product.id + 1} compact />
              </button>
            </div>
          </div>
          <div className="detail-copy">
            <div className="eyebrow">
              <span />
              {product.category}
            </div>
            <h1>{product.name}</h1>
            <p className="detail-code">Kode produk: {product.code}</p>
            <p className="lead">{product.description}</p>
            <div className="info-alert">
              <Icon name="phone" size={20} />
              <span>
                Harga dan ketersediaan produk dapat dikonsultasikan langsung dengan tim kami.
              </span>
            </div>
            <Button onClick={consult} className="detail-cta">
              <Icon name="phone" size={19} /> Konsultasi Harga via WhatsApp
            </Button>
            <div className="spec-box">
              <h3>Spesifikasi Produk</h3>
              {[
                ["Material", "[Placeholder]"],
                ["Ukuran", "[Placeholder]"],
                ["Finishing", "[Placeholder]"],
                ["Variasi", "[Placeholder]"],
              ].map(([a, b]) => (
                <div key={a}>
                  <span>{a}</span>
                  <strong>{b}</strong>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="section detail-note">
        <div className="container">
          <SectionTitle
            eyebrow="Informasi Produk"
            title="Butuh ukuran atau spesifikasi tertentu?"
          />
          <p>
            Tim kami siap membantu memeriksa pilihan produk sesuai kebutuhan proyek Anda. Informasi
            spesifikasi akan dilengkapi setelah data resmi tersedia.
          </p>
        </div>
      </section>
    </>
  );
}

function ContactPage() {
  const [sent, setSent] = useState(false);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };
  return (
    <>
      <PageHero
        eyebrow="Hubungi Kami"
        title="Mari diskusikan kebutuhan Anda."
        description="Sampaikan kebutuhan produk atau proyek Anda. Tim kami akan membantu memberikan informasi yang relevan."
      />
      <section className="section contact-section">
        <div className="container contact-grid">
          <div className="contact-copy">
            <SectionTitle eyebrow="Informasi Kontak" title="Kami siap membantu." />
            <p>
              Informasi kontak di bawah masih berupa placeholder dan dapat diperbarui setelah data
              resmi perusahaan tersedia.
            </p>
            <div className="contact-list">
              <div>
                <i>
                  <Icon name="phone" />
                </i>
                <span>
                  <small>WHATSAPP / TELEPON</small>
                  <strong>[Nomor telepon perusahaan]</strong>
                </span>
              </div>
              <div>
                <i>
                  <Icon name="mail" />
                </i>
                <span>
                  <small>EMAIL</small>
                  <strong>[Email perusahaan]</strong>
                </span>
              </div>
              <div>
                <i>
                  <Icon name="map" />
                </i>
                <span>
                  <small>ALAMAT</small>
                  <strong>[Alamat lengkap perusahaan], Purwokerto</strong>
                </span>
              </div>
              <div>
                <i>
                  <Icon name="clock" />
                </i>
                <span>
                  <small>JAM OPERASIONAL</small>
                  <strong>[Hari dan jam operasional]</strong>
                </span>
              </div>
            </div>
            <div className="map-placeholder">
              <Icon name="map" size={30} />
              <strong>Google Maps</strong>
              <span>Peta akan ditampilkan setelah alamat tersedia.</span>
            </div>
          </div>
          <form className="contact-form" onSubmit={submit}>
            <span className="form-label">FORMULIR PERTANYAAN</span>
            <h2>Ceritakan kebutuhan Anda.</h2>
            {sent ? (
              <div className="success-state">
                <i>
                  <Icon name="check" size={25} />
                </i>
                <h3>Pesan Anda sudah dicatat.</h3>
                <p>
                  Ini adalah tampilan demo. Integrasi pengiriman akan diaktifkan setelah detail
                  kontak tersedia.
                </p>
                <Button variant="secondary" onClick={() => setSent(false)}>
                  Kirim Pesan Lain
                </Button>
              </div>
            ) : (
              <>
                <div className="field-row">
                  <label>
                    Nama lengkap
                    <input required placeholder="Masukkan nama Anda" />
                  </label>
                  <label>
                    Nomor WhatsApp
                    <input required type="tel" placeholder="Contoh: 08xxxxxxxxxx" />
                  </label>
                </div>
                <label>
                  Email <span>(opsional)</span>
                  <input type="email" placeholder="nama@email.com" />
                </label>
                <label>
                  Kebutuhan produk
                  <select defaultValue="">
                    <option value="" disabled>
                      Pilih kategori produk
                    </option>
                    {categories.slice(1).map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                </label>
                <label>
                  Pesan
                  <textarea
                    required
                    rows={5}
                    placeholder="Jelaskan produk, ukuran, atau kebutuhan proyek Anda..."
                  />
                </label>
                <Button type="submit">
                  Kirim Pertanyaan <Icon name="arrow" size={18} />
                </Button>
                <small className="privacy">
                  Dengan mengirim formulir, Anda menyetujui untuk dihubungi terkait pertanyaan ini.
                </small>
              </>
            )}
          </form>
        </div>
      </section>
    </>
  );
}

function Footer({ navigate }: { navigate: (p: Page) => void }) {
  return (
    <footer>
      <div className="container footer-grid">
        <div className="footer-brand">
          <Logo light />
          <p>Partner untuk kebutuhan produk aluminium dan material konstruksi di Purwokerto.</p>
          <span>Informasi perusahaan masih berupa placeholder.</span>
        </div>
        <div>
          <h4>Navigasi</h4>
          {[
            ["home", "Beranda"],
            ["about", "Tentang Kami"],
            ["products", "Katalog Produk"],
            ["contact", "Hubungi Kami"],
          ].map(([p, l]) => (
            <button key={p} onClick={() => navigate(p as Page)}>
              {l}
            </button>
          ))}
        </div>
        <div>
          <h4>Kategori Produk</h4>
          {categories.slice(1).map((c) => (
            <button key={c} onClick={() => navigate("products")}>
              {c}
            </button>
          ))}
        </div>
        <div>
          <h4>Kontak</h4>
          <p>
            <Icon name="map" size={17} />
            [Alamat perusahaan], Purwokerto
          </p>
          <p>
            <Icon name="phone" size={17} />
            [Nomor WhatsApp]
          </p>
          <p>
            <Icon name="mail" size={17} />
            [Email perusahaan]
          </p>
        </div>
      </div>
      <div className="container copyright">
        <span>
          © {new Date().getFullYear()} Central Aluminium Purwokerto. Hak cipta dilindungi.
        </span>
        <span>Company Profile & Product Catalog</span>
      </div>
    </footer>
  );
}

export default function App() {
  const [page, setPage] = useState<Page>("home");
  const [selected, setSelected] = useState<Product | null>(null);
  const navigate = (next: Page) => {
    setSelected(null);
    setPage(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const detail = (p: Product) => {
    setSelected(p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  useEffect(() => {
    document.title = "Central Aluminium Purwokerto | Produk Aluminium & Material Konstruksi";
  }, []);
  return (
    <div className="app">
      <Header page={selected ? "products" : page} navigate={navigate} />
      <main>
        {selected ? (
          <ProductDetail
            product={selected}
            back={() => setSelected(null)}
            consult={() => navigate("contact")}
          />
        ) : page === "home" ? (
          <HomePage navigate={navigate} detail={detail} />
        ) : page === "about" ? (
          <AboutPage navigate={navigate} />
        ) : page === "products" ? (
          <CatalogPage navigate={navigate} detail={detail} />
        ) : (
          <ContactPage />
        )}
      </main>
      <Footer navigate={navigate} />
      <button
        className="floating-wa"
        onClick={() => navigate("contact")}
        aria-label="Hubungi via WhatsApp"
      >
        <Icon name="phone" size={25} />
        <span>WhatsApp</span>
      </button>
    </div>
  );
}

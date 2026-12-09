import { Layers, Package, ShieldCheck, Target, Users } from "lucide-react";
import Advantages from "../components/Advantages";
import PageHero from "../components/PageHero";
import SectionTitle from "../components/SectionTitle";
import WhatsAppCta from "../components/WhatsAppCta";
import { usePageMeta } from "../hooks/usePageMeta";
import { HERO_IMAGE } from "../utils/assets";

const values = [
  [ShieldCheck, "Integritas"],
  [Package, "Kualitas"],
  [Users, "Pelayanan"],
  [Target, "Ketepatan"],
];

export default function About() {
  usePageMeta({
    title: "Tentang Kami",
    description: "Kenali Central Aluminium Purwokerto, usaha penjualan produk aluminium dan material konstruksi di Purwokerto: profil, visi, misi, dan nilai kami.",
  });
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
            <SectionTitle eyebrow="Siapa Kami" title="Solusi material dari Purwokerto untuk kebutuhan Anda." />
            <p className="lead">
              Central Aluminium Purwokerto bergerak di bidang penjualan produk aluminium dan kebutuhan material
              konstruksi.
            </p>
            <p>
              Bagian ini disiapkan untuk profil perusahaan, sejarah usaha, area layanan, dan informasi legal
              yang akan ditambahkan setelah data resmi tersedia.
            </p>
            <div className="placeholder-note">
              <Layers size={20} />
              <span>
                <strong>Informasi perusahaan</strong>Konten ini masih menggunakan placeholder dan siap diperbarui.
              </span>
            </div>
          </div>
          <div className="about-visual">
            <img src={HERO_IMAGE} alt="Produk aluminium Central Aluminium" loading="lazy" />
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
            <Target size={32} />
            <span>VISI</span>
            <h3>Menjadi partner material aluminium yang dapat diandalkan.</h3>
            <p>Placeholder visi perusahaan. Pernyataan resmi akan ditambahkan setelah tersedia.</p>
          </div>
          <div className="vision-card">
            <Layers size={32} />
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
          <SectionTitle eyebrow="Nilai Kami" title="Prinsip dalam melayani setiap pelanggan." center />
          <div className="value-grid">
            {values.map(([Icon, title]) => (
              <div key={title}>
                <Icon size={26} />
                <strong>{title}</strong>
                <span>Deskripsi nilai perusahaan akan diperbarui.</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Advantages />
      <WhatsAppCta />
    </>
  );
}

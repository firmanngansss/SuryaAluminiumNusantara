import { Layers, MapPin, MessageCircle, Package, Phone, Target } from "lucide-react";
import Advantages from "../components/Advantages";
import PageHero from "../components/PageHero";
import SectionTitle from "../components/SectionTitle";
import WhatsAppCta from "../components/WhatsAppCta";
import { usePageMeta } from "../hooks/usePageMeta";
import { HERO_IMAGE } from "../utils/assets";
import { BUSINESS, LOGO } from "../utils/business";

const facts = [
  [Package, "Produk", "Aluminium dan material konstruksi: profil, aksesori, dan material pendukung."],
  [MapPin, "Lokasi", `${BUSINESS.street}, ${BUSINESS.district}, ${BUSINESS.regency}.`],
  [MessageCircle, "Konsultasi", "Tanyakan produk, ukuran, dan ketersediaan lewat WhatsApp."],
  [Phone, "Kontak", `${BUSINESS.phoneDisplay} (WhatsApp / telepon).`],
];

export default function About() {
  usePageMeta({
    title: "Tentang Kami",
    description: `Kenali ${BUSINESS.name}, usaha penjualan produk aluminium dan material konstruksi di ${BUSINESS.district}, ${BUSINESS.regency}.`,
  });
  return (
    <>
      <PageHero
        eyebrow="Profil Perusahaan"
        title={`Tentang ${BUSINESS.name}`}
        description="Mengenal usaha kami dan cara kami melayani kebutuhan aluminium Anda."
      />
      <section className="section">
        <div className="container split about-split">
          <div>
            <SectionTitle eyebrow="Siapa Kami" title="Kebutuhan aluminium dan material konstruksi di Purwokerto." />
            <p className="lead">
              {BUSINESS.name} bergerak di bidang penjualan produk aluminium dan kebutuhan material konstruksi.
              Toko kami berada di {BUSINESS.street}, {BUSINESS.district}, {BUSINESS.regency}.
            </p>
            <p>
              Kami menyediakan pilihan produk untuk berbagai kebutuhan, mulai dari rangka kusen hingga material
              pendukung. Detail ukuran, harga, dan ketersediaan dapat ditanyakan langsung melalui WhatsApp.
            </p>
          </div>
          <div className="about-visual">
            <img src={HERO_IMAGE} alt={`Profil aluminium - ilustrasi ${BUSINESS.name}`} loading="lazy" />
            <div className="about-stamp">
              SURYA
              <br />
              <strong>ALUMINIUM</strong>
              <br />
              NUSANTARA
            </div>
          </div>
        </div>
      </section>
      <section className="section vision-section">
        <div className="container vision-grid">
          <div className="vision-card dark">
            <Target size={32} />
            <span>VISI</span>
            <h3>Menjadi toko aluminium dan material konstruksi yang dapat diandalkan di Purwokerto dan sekitarnya.</h3>
          </div>
          <div className="vision-card">
            <Layers size={32} />
            <span>MISI</span>
            <h3>Melayani kebutuhan material pelanggan dengan jujur dan jelas.</h3>
            <ul>
              <li>Menyediakan pilihan produk aluminium dan material konstruksi sesuai kebutuhan.</li>
              <li>Memberikan informasi produk yang jelas dan tidak menyesatkan.</li>
              <li>Melayani konsultasi dengan ramah dan mudah dihubungi lewat WhatsApp.</li>
              <li>Menjaga kepercayaan pelanggan melalui pelayanan yang profesional.</li>
            </ul>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionTitle eyebrow="Informasi Toko" title="Yang perlu Anda ketahui tentang kami." center />
          <div className="value-grid">
            {facts.map(([Icon, title, desc]) => (
              <div key={title}>
                <Icon size={26} />
                <strong>{title}</strong>
                <span>{desc}</span>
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

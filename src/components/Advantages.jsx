import { MessageCircle, Package, Target } from "lucide-react";
import SectionTitle from "./SectionTitle";

const items = [
  [Package, "Pilihan Produk", "Aluminium dan material konstruksi untuk berbagai kebutuhan."],
  [Target, "Konsultasi Kebutuhan", "Sampaikan kebutuhan Anda agar kami bantu carikan produk yang sesuai."],
  [MessageCircle, "Mudah Dihubungi", "Tanya produk dan ketersediaan langsung lewat WhatsApp."],
];

export default function Advantages() {
  return (
    <section className="section why-section">
      <div className="container">
        <SectionTitle
          eyebrow="Mengapa Memilih Kami"
          title="Cara mudah menemukan material yang Anda butuhkan."
          description="Dari melihat katalog sampai bertanya ke toko, semuanya bisa dilakukan dari satu website."
          center
        />
        <div className="why-grid">
          {items.map(([Icon, title, desc], i) => (
            <div className="why-card" key={title}>
              <span className="why-number">0{i + 1}</span>
              <div className="why-icon">
                <Icon size={28} />
              </div>
              <h3>{title}</h3>
              <p>{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

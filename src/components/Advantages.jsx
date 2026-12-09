import { Package, ShieldCheck, Target } from "lucide-react";
import SectionTitle from "./SectionTitle";

const items = [
  [Package, "Produk Terpilih", "Pilihan produk untuk berbagai kebutuhan proyek dan konstruksi."],
  [Target, "Solusi Tepat Guna", "Konsultasi untuk membantu menemukan material yang sesuai."],
  [ShieldCheck, "Layanan Profesional", "Komunikasi yang jelas dan pelayanan yang dapat diandalkan."],
];

export default function Advantages() {
  return (
    <section className="section why-section">
      <div className="container">
        <SectionTitle
          eyebrow="Mengapa Memilih Kami"
          title="Partner yang memahami kebutuhan material Anda."
          description="Kami mengutamakan pengalaman yang mudah, informatif, dan profesional sejak konsultasi hingga pemilihan produk."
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

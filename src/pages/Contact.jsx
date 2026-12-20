import { ArrowRight, Check, Clock, ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { useState } from "react";
import Button from "../components/Button";
import PageHero from "../components/PageHero";
import SectionTitle from "../components/SectionTitle";
import { usePageMeta } from "../hooks/usePageMeta";
import { categories } from "../data/catalog";
import { BUSINESS } from "../utils/business";
import { localBusinessJsonLd } from "../utils/seo";
import { whatsappUrl } from "../utils/whatsapp";
import { validateInquiry } from "../utils/validation";

const empty = { name: "", phone: "", email: "", category: "", message: "" };

export default function Contact() {
  usePageMeta({
    title: "Kontak",
    description: `Hubungi ${BUSINESS.name} di ${BUSINESS.address} atau via WhatsApp ${BUSINESS.phoneDisplay} untuk informasi produk aluminium dan material konstruksi.`,
    jsonLd: localBusinessJsonLd(),
  });
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [sentUrl, setSentUrl] = useState(null);

  const bind = (name, maxLength) => ({
    name,
    maxLength,
    value: form[name],
    "aria-invalid": Boolean(errors[name]),
    onChange: (e) => setForm({ ...form, [name]: e.target.value }),
  });
  const error = (name) => errors[name] && <span className="field-error">{errors[name]}</span>;

  const submit = (e) => {
    e.preventDefault();
    const found = validateInquiry(form);
    setErrors(found);
    if (Object.keys(found).length) return;
    const url = whatsappUrl(
      [
        `Halo ${BUSINESS.name}, saya ingin bertanya.`,
        `Nama: ${form.name.trim()}`,
        `No. WhatsApp: ${form.phone.trim()}`,
        form.email.trim() && `Email: ${form.email.trim()}`,
        form.category && `Kebutuhan: ${form.category}`,
        `Pesan: ${form.message.trim()}`,
      ]
        .filter(Boolean)
        .join("\n"),
    );
    window.open(url, "_blank", "noopener,noreferrer");
    setSentUrl(url);
  };

  const info = [
    [Phone, "WHATSAPP / TELEPON", BUSINESS.phoneDisplay],
    [MapPin, "ALAMAT", BUSINESS.address],
    BUSINESS.email && [Mail, "EMAIL", BUSINESS.email],
    BUSINESS.hours && [Clock, "JAM OPERASIONAL", BUSINESS.hours],
  ].filter(Boolean);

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
            <p>Kunjungi toko kami atau hubungi lewat WhatsApp untuk menanyakan produk dan kebutuhan proyek Anda.</p>
            <div className="contact-list">
              {info.map(([Icon, label, value]) => (
                <div key={label}>
                  <i>
                    <Icon size={20} />
                  </i>
                  <span>
                    <small>{label}</small>
                    <strong>{value}</strong>
                  </span>
                </div>
              ))}
            </div>
            <a className="map-link" href={BUSINESS.mapsUrl} target="_blank" rel="noopener noreferrer">
              <MapPin size={30} />
              <strong>Lihat lokasi di Google Maps</strong>
              <span>
                {BUSINESS.address} <ExternalLink size={12} aria-hidden="true" />
              </span>
            </a>
          </div>
          <form className="contact-form" onSubmit={submit} noValidate>
            <span className="form-label">FORMULIR PERTANYAAN</span>
            <h2>Ceritakan kebutuhan Anda.</h2>
            {sentUrl ? (
              <div className="success-state" role="status">
                <i>
                  <Check size={25} />
                </i>
                <h3>Lanjutkan di WhatsApp.</h3>
                <p>
                  Pesan belum terkirim sampai Anda menekan tombol kirim di WhatsApp.{" "}
                  <a href={sentUrl} target="_blank" rel="noopener noreferrer">
                    Buka WhatsApp
                  </a>
                </p>
                <Button
                  variant="secondary"
                  onClick={() => {
                    setForm(empty);
                    setSentUrl(null);
                  }}
                >
                  Tulis Pesan Lain
                </Button>
              </div>
            ) : (
              <>
                <div className="field-row">
                  <label>
                    Nama lengkap
                    <input {...bind("name", 80)} placeholder="Masukkan nama Anda" />
                    {error("name")}
                  </label>
                  <label>
                    Nomor WhatsApp
                    <input {...bind("phone", 20)} type="tel" placeholder="Contoh: 08xxxxxxxxxx" />
                    {error("phone")}
                  </label>
                </div>
                <label>
                  Email <span>(opsional)</span>
                  <input {...bind("email", 120)} type="email" placeholder="nama@email.com" />
                  {error("email")}
                </label>
                <label>
                  Kebutuhan produk
                  <select {...bind("category")}>
                    <option value="">Pilih kategori produk</option>
                    {categories.map((c) => (
                      <option key={c.slug}>{c.name}</option>
                    ))}
                  </select>
                </label>
                <label>
                  Pesan
                  <textarea {...bind("message", 1000)} rows={5} placeholder="Jelaskan produk, ukuran, atau kebutuhan proyek Anda..." />
                  {error("message")}
                </label>
                <Button type="submit">
                  Kirim via WhatsApp <ArrowRight size={18} />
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

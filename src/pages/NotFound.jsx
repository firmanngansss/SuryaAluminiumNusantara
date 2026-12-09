import Button from "../components/Button";
import PageHero from "../components/PageHero";
import { usePageMeta } from "../hooks/usePageMeta";

export default function NotFound() {
  usePageMeta({ title: "Halaman Tidak Ditemukan", noindex: true });
  return (
    <>
      <PageHero eyebrow="404" title="Halaman tidak ditemukan." description="Alamat yang Anda buka tidak tersedia." />
      <section className="section">
        <div className="container">
          <Button to="/">Kembali ke Beranda</Button>
        </div>
      </section>
    </>
  );
}

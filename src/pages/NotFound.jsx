import Button from "../components/Button";
import PageHero from "../components/PageHero";
import { usePageTitle } from "../hooks/usePageTitle";

export default function NotFound() {
  usePageTitle("Halaman Tidak Ditemukan");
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

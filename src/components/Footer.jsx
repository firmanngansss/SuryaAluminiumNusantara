import { Mail, MapPin, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import Logo from "./Logo";
import { categories } from "../services/productService";
import { BUSINESS } from "../utils/business";
import { whatsappUrl } from "../utils/whatsapp";

export default function Footer() {
  return (
    <footer>
      <div className="container footer-grid">
        <div className="footer-brand">
          <Logo light />
          <p>Partner untuk kebutuhan produk aluminium dan material konstruksi di Purwokerto.</p>
          <span>Sebagian informasi perusahaan masih berupa placeholder.</span>
        </div>
        <div>
          <h4>Navigasi</h4>
          <Link to="/">Beranda</Link>
          <Link to="/about">Tentang Kami</Link>
          <Link to="/products">Katalog Produk</Link>
          <Link to="/contact">Hubungi Kami</Link>
        </div>
        <div>
          <h4>Kategori Produk</h4>
          {categories.map((c) => (
            <Link key={c.slug} to={`/products?category=${c.slug}`}>
              {c.name}
            </Link>
          ))}
        </div>
        <div>
          <h4>Kontak</h4>
          <p>
            <MapPin size={17} />
            {BUSINESS.address ?? "[Alamat perusahaan], Purwokerto"}
          </p>
          <p>
            <Phone size={17} />
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
              {BUSINESS.phoneDisplay}
            </a>
          </p>
          <p>
            <Mail size={17} />
            {BUSINESS.email ?? "[Email perusahaan]"}
          </p>
        </div>
      </div>
      <div className="container copyright">
        <span>
          © {new Date().getFullYear()} {BUSINESS.name}. Hak cipta dilindungi.
        </span>
        <span>Company Profile & Product Catalog</span>
      </div>
    </footer>
  );
}

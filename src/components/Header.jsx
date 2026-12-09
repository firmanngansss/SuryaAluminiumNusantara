import { Clock, MapPin, Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import Button from "./Button";
import Logo from "./Logo";
import { BUSINESS } from "../utils/business";
import { whatsappUrl } from "../utils/whatsapp";

const links = [
  ["/", "Beranda"],
  ["/about", "Tentang Kami"],
  ["/products", "Produk"],
  ["/contact", "Kontak"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);

  const consult = (className) => (
    <Button href={whatsappUrl()} className={className}>
      <Phone size={18} /> Konsultasi Sekarang
    </Button>
  );

  return (
    <>
      <div className="topbar">
        <div className="container topbar-inner">
          <span>Solusi material aluminium untuk kebutuhan Anda</span>
          <div>
            <span>
              <MapPin size={14} /> Purwokerto, Jawa Tengah
            </span>
            <span>
              <Clock size={14} /> Jam operasional: {BUSINESS.hours ?? "[Placeholder]"}
            </span>
          </div>
        </div>
      </div>
      <header className="header">
        <div className="container header-inner">
          <Link className="logo-button" to="/" aria-label="Ke beranda">
            <Logo />
          </Link>
          <nav className={open ? "nav open" : "nav"} aria-label="Navigasi utama">
            {links.map(([to, label]) => (
              <NavLink key={to} to={to} end={to === "/"} onClick={() => setOpen(false)}>
                {label}
              </NavLink>
            ))}
            {consult("mobile-contact")}
          </nav>
          {consult("desktop-contact")}
          <button
            className="menu-button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label={open ? "Tutup menu" : "Buka menu"}
          >
            {open ? <X size={25} /> : <Menu size={25} />}
          </button>
        </div>
      </header>
    </>
  );
}

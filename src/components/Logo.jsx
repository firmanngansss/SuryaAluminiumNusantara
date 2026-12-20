import { LOGO } from "../utils/business";

// Tanda logo (SVG lokal) + teks. Berfungsi di latar terang maupun gelap (light = latar gelap).
export default function Logo({ light = false }) {
  return (
    <div className="logo">
      <img className="logo-mark" src={LOGO.mark} alt="" width="42" height="42" />
      <div>
        <strong className={light ? "text-white" : "text-navy"}>SURYA ALUMINIUM</strong>
        <small className={light ? "text-silver" : "text-slate"}>NUSANTARA</small>
      </div>
    </div>
  );
}

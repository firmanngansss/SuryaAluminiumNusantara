import { ArrowRight, Phone } from "lucide-react";
import Button from "./Button";
import { whatsappUrl } from "../utils/whatsapp";

export default function WhatsAppCta() {
  return (
    <section className="cta-band">
      <div className="container cta-inner">
        <div className="cta-icon">
          <Phone size={28} />
        </div>
        <div>
          <span>BUTUH BANTUAN MEMILIH PRODUK?</span>
          <h2>Konsultasikan kebutuhan material Anda dengan tim kami.</h2>
          <p>Kami siap membantu Anda menemukan pilihan produk yang sesuai dengan kebutuhan proyek.</p>
        </div>
        <Button variant="light" href={whatsappUrl()}>
          Hubungi via WhatsApp <ArrowRight size={18} />
        </Button>
      </div>
    </section>
  );
}

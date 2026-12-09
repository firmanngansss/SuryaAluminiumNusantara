import { Phone } from "lucide-react";
import { whatsappUrl } from "../utils/whatsapp";

export default function FloatingWhatsApp() {
  return (
    <a className="floating-wa" href={whatsappUrl()} target="_blank" rel="noopener noreferrer" aria-label="Hubungi via WhatsApp">
      <Phone size={25} />
      <span>WhatsApp</span>
    </a>
  );
}

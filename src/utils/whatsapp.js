import { BUSINESS } from "./business";

export const GENERAL_MESSAGE = `Halo ${BUSINESS.name}, saya ingin berkonsultasi mengenai produk aluminium dan material konstruksi. Terima kasih.`;

export const whatsappUrl = (message = GENERAL_MESSAGE) =>
  `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(message)}`;

export const productMessage = (name) =>
  `Halo ${BUSINESS.name}, saya ingin bertanya mengenai produk ${name}. Mohon informasi lebih lanjut. Terima kasih.`;

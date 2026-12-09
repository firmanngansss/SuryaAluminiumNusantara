import { BUSINESS } from "./business";

export const GENERAL_MESSAGE =
  "Halo Central Aluminium, saya ingin berkonsultasi mengenai produk aluminium.";

export const whatsappUrl = (message = GENERAL_MESSAGE) =>
  `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(message)}`;

export const productMessage = (name) =>
  `Halo Central Aluminium, saya ingin bertanya mengenai produk ${name}. Mohon informasi harga, spesifikasi, dan ketersediaannya.`;

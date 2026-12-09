export function validateInquiry({ name, phone, email, message }) {
  const errors = {};
  if (name.trim().length < 2) errors.name = "Nama minimal 2 karakter.";
  if (!/^(\+?62|0)8\d{7,12}$/.test(phone.replace(/[\s-]/g, ""))) errors.phone = "Nomor WhatsApp tidak valid.";
  if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errors.email = "Format email tidak valid.";
  if (message.trim().length < 10) errors.message = "Pesan minimal 10 karakter.";
  return errors;
}

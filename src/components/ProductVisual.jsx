// Ilustrasi sementara sampai foto produk asli diunggah.
export default function ProductVisual({ index, compact = false }) {
  return (
    <div className={`product-visual product-${(index % 6) + 1} ${compact ? "compact" : ""}`} aria-hidden="true">
      <div className="profile profile-a" />
      <div className="profile profile-b" />
      <div className="profile profile-c" />
      <span className="visual-label">PRODUCT {String(index + 1).padStart(2, "0")}</span>
    </div>
  );
}

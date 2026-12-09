import { assetUrl } from "../utils/assets";
import ProductVisual from "./ProductVisual";

// Foto produk dari folder public/. Jika belum ada foto, tampilkan ilustrasi sementara.
export default function ProductImage({ src, alt, index = 0, compact = false, priority = false }) {
  if (!src) return <ProductVisual index={index} compact={compact} />;
  return (
    <div className={`product-visual has-photo ${compact ? "compact" : ""}`}>
      <img
        src={assetUrl(src)}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        width="800"
        height="600"
      />
    </div>
  );
}

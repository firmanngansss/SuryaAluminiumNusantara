import { useEffect, useState } from "react";
import { assetUrl } from "../utils/assets";
import ProductVisual from "./ProductVisual";

// Foto produk dari folder public/. Jika belum ada foto, atau file tidak ditemukan/rusak,
// tampilkan ilustrasi sementara (tidak pernah menampilkan ikon gambar rusak).
export default function ProductImage({ src, alt, index = 0, compact = false, priority = false }) {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [src]);
  if (!src || failed) return <ProductVisual index={index} compact={compact} />;
  return (
    <div className={`product-visual has-photo ${compact ? "compact" : ""}`}>
      <img
        src={assetUrl(src)}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        width="800"
        height="600"
        onError={() => setFailed(true)}
      />
    </div>
  );
}

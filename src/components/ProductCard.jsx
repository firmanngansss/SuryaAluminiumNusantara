import { ArrowRight, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import ProductImage from "./ProductImage";
import { productMessage, whatsappUrl } from "../utils/whatsapp";

export default function ProductCard({ product }) {
  return (
    <article className="product-card">
      <ProductImage src={product.image} alt={`${product.name} - ${product.category}`} index={product.id - 1} />
      <div className="product-info">
        <div className="product-meta">
          <span>{product.category}</span>
          {product.code && <small>{product.code}</small>}
        </div>
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <div className="product-actions">
          <Link to={`/products/${product.slug}`}>
            Lihat Detail <ArrowRight size={17} />
          </Link>
          <a
            className="icon-button"
            href={whatsappUrl(productMessage(product.name))}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Konsultasi ${product.name} via WhatsApp`}
          >
            <Phone size={18} />
          </a>
        </div>
      </div>
    </article>
  );
}

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const FALLBACK_SVG =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300">
      <rect width="400" height="300" fill="#eef2ff"/>
      <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#1e1b4b" font-family="system-ui, sans-serif" font-size="20" font-weight="600">
        OmniStore Item
      </text>
    </svg>`
  );

function getProductImage(product) {
  if (product?.thumbnail) return product.thumbnail;
  if (Array.isArray(product?.images) && product.images.length > 0) {
    return product.images[0];
  }
  return FALLBACK_SVG;
}

export default function ProductCard({ product, onAddToCart }) {
  const [imgSrc, setImgSrc] = useState(() => getProductImage(product));

  useEffect(() => {
    setImgSrc(getProductImage(product));
  }, [product]);

  return (
    <article className="product-card">
      <Link to={`/product/${product.id}`} className="product-link">
        <div className="product-image-wrap">
          <img
            src={imgSrc}
            alt={product.title}
            className="product-image"
            loading="lazy"
            onError={() => {
              if (imgSrc !== FALLBACK_SVG) {
                setImgSrc(FALLBACK_SVG);
              }
            }}
          />
        </div>
        <h3 className="product-title">{product.title}</h3>
      </Link>

      <div className="product-meta">
        <span className="product-price">₹{product.price}</span>
        <span className="product-category">{product.category}</span>
      </div>

      <button
        type="button"
        className="add-to-cart-btn"
        onClick={() => onAddToCart(product)}
      >
        Add to Cart
      </button>
    </article>
  );
}
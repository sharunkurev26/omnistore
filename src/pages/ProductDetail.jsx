import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

export default function ProductDetail({ onAddToCart }) {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;

    async function fetchProductDetail() {
      setLoading(true);
      setError("");

      try {
        const res = await fetch(`https://dummyjson.com/products/${id}`);
        if (!res.ok) {
          throw new Error(`Request failed with status ${res.status}`);
        }
        const data = await res.json();
        if (!ignore) {
          setProduct(data);
          setSelectedImage(data.thumbnail || data.images?.[0] || "");
        }
      } catch (err) {
        if (!ignore) {
          setError(err.message || "Could not load product details.");
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    fetchProductDetail();
    return () => {
      ignore = true;
    };
  }, [id]);

  if (loading) {
    return <p className="status-message">Loading product...</p>;
  }

  if (error || !product) {
    return (
      <section className="status-message">
        <p className="error-message">{error || "Product not found."}</p>
        <Link to="/" className="back-link">
          ← Back to store
        </Link>
      </section>
    );
  }

  const images = product.images?.length ? product.images : [product.thumbnail];

  return (
    <section className="product-detail">
      <Link to="/" className="back-link">
        ← Back to store
      </Link>

      <div className="detail-grid">
        <div className="detail-images">
          <img
            src={selectedImage}
            alt={product.title}
            className="detail-main-img"
          />
          <div className="detail-thumbs">
            {images.map((url, index) => (
              <button
                key={`${url}-${index}`}
                type="button"
                className={`thumb-btn ${selectedImage === url ? "active" : ""}`}
                onClick={() => setSelectedImage(url)}
              >
                <img src={url} alt={`${product.title} ${index + 1}`} />
              </button>
            ))}
          </div>
        </div>

        <div className="detail-body">
          <p className="detail-category">{product.category}</p>
          <h1>{product.title}</h1>
          <p className="detail-rating">Rating: ⭐ {product.rating} / 5</p>
          <p className="detail-price">₹{product.price}</p>
          <p className="detail-description">{product.description}</p>

          <button
            type="button"
            className="add-to-cart-btn"
            onClick={() => onAddToCart(product)}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </section>
  );
}
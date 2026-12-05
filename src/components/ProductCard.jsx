export default function ProductCard({ product, onAddToCart }) {
  const title = product.title ?? product.name ?? "Untitled Product";
  const imageSrc = product.thumbnailUrl ?? product.image ?? "";
  const category = product.category ?? "";
  const description = product.description ?? "";
  const price = product.price ?? 0;

  return (
    <div className="product-card">
      {imageSrc && (
        <img
          src={imageSrc}
          alt={title}
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />
      )}

      <h3>{title}</h3>
      {category && <p className="product-category">{category}</p>}
      {description && <p className="product-description">{description}</p>}
      <p className="product-price">₹{price}</p>

      <button type="button" onClick={() => onAddToCart(product)}>
        Add to Cart
      </button>
    </div>
  );
}
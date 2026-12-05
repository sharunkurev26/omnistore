import { useState } from "react";
import products from "./data/products";
import ProductCard from "./components/ProductCard";

const CATEGORIES = ["For You", "Electronics", "Mobiles", "Fashion"];

export default function App() {
  const [cart, setCart] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("For You");
  const [isCartOpen, setIsCartOpen] = useState(false);

  const handleAddToCart = (product) => {
    setCart((prev) => {
      const exists = prev.find((item) => item.id === product.id);
      if (exists) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [
        ...prev,
        { id: product.id, title: product.title, price: product.price, qty: 1 },
      ];
    });
  };

  const handleUpdateQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const handleRemoveItem = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "For You" || product.category === selectedCategory;
    const matchesSearch = product.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="app-shell">
      <header className="store-header">
        <div className="brand">OmniStore</div>

        <input
          type="text"
          className="search-input"
          placeholder="Search for products, brands and more..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />

        <button
          type="button"
          className="cart-trigger-btn"
          onClick={() => setIsCartOpen(true)}
          aria-label="Open Cart"
        >
          🛒 Cart <span className="cart-badge">{totalItems}</span>
        </button>
      </header>

      <nav className="category-bar" aria-label="Product Categories">
        {CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            className={`category-pill ${
              selectedCategory === category ? "active" : ""
            }`}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </nav>

      <main className="product-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={handleAddToCart}
            />
          ))
        ) : (
          <p className="empty-message">No products found</p>
        )}
      </main>

      {isCartOpen && (
        <div className="cart-overlay" onClick={() => setIsCartOpen(false)}>
          <aside className="cart-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="cart-drawer-header">
              <h2>Your Cart ({totalItems})</h2>
              <button
                type="button"
                className="close-cart-btn"
                onClick={() => setIsCartOpen(false)}
              >
                ✕
              </button>
            </div>

            {cart.length === 0 ? (
              <p className="empty-cart-text">
                Your cart is empty. Add items to review them here.
              </p>
            ) : (
              <>
                <div className="cart-items-list">
                  {cart.map((item) => (
                    <div key={item.id} className="cart-item-row">
                      <div className="cart-item-info">
                        <h4>{item.title}</h4>
                        <p>
                          ₹{item.price} × {item.qty} ={" "}
                          <strong>₹{item.price * item.qty}</strong>
                        </p>
                      </div>

                      <div className="cart-item-controls">
                        <button
                          type="button"
                          onClick={() => handleUpdateQty(item.id, -1)}
                        >
                          -
                        </button>
                        <span>{item.qty}</span>
                        <button
                          type="button"
                          onClick={() => handleUpdateQty(item.id, 1)}
                        >
                          +
                        </button>
                        <button
                          type="button"
                          className="remove-btn"
                          onClick={() => handleRemoveItem(item.id)}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="cart-drawer-footer">
                  <div className="cart-total-row">
                    <span>Total Amount</span>
                    <strong>₹{totalPrice}</strong>
                  </div>
                </div>
              </>
            )}
          </aside>
        </div>
      )}
    </div>
  );
}
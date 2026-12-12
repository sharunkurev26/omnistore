
   
import { useEffect, useState } from "react";
import { Link, Route, Routes } from "react-router-dom";
import ProductCard from "./components/ProductCard";
import ProductDetail from "./pages/ProductDetail";

const CATEGORIES = [
  "For You",
  "Electronics",
  "Fashion",
  "Mobiles",
  "Home & Living",
  "Beauty",
  "Fragrances",
  "Groceries",
];

const CATEGORY_SLUGS = {
  "For You": null,
  Electronics: ["laptops", "tablets", "smartphones", "mobile-accessories"],
  Fashion: [
    "mens-shirts",
    "mens-shoes",
    "mens-watches",
    "womens-dresses",
    "womens-shoes",
    "womens-watches",
    "womens-bags",
    "womens-jewellery",
    "tops",
    "sunglasses",
  ],
  Mobiles: ["smartphones", "mobile-accessories"],
  "Home & Living": ["furniture", "home-decoration", "kitchen-accessories"],
  Beauty: ["beauty", "skin-care"],
  Fragrances: ["fragrances"],
  Groceries: ["groceries"],
};

export default function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [cart, setCart] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("For You");
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    let ignore = false;

    async function loadProducts() {
      setLoading(true);
      setError("");

      try {
        const response = await fetch("https://dummyjson.com/products?limit=100");
        if (!response.ok) {
          throw new Error(`Failed to fetch products (${response.status})`);
        }
        const data = await response.json();
        if (!ignore) {
          setProducts(data.products || []);
        }
      } catch (err) {
        if (!ignore) {
          setError(
            err.message || "Unable to load products right now. Please try again."
          );
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    loadProducts();
    return () => {
      ignore = true;
    };
  }, []);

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
        {
          id: product.id,
          title: product.title,
          price: product.price,
          thumbnail: product.thumbnail || product.images?.[0] || "",
          qty: 1,
        },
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
    const allowedCategories = CATEGORY_SLUGS[selectedCategory];
    const slug = (product.category || "").toLowerCase();
    const matchesCategory =
      !allowedCategories || allowedCategories.includes(slug);
    const matchesSearch = product.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="app-shell">
      <header className="store-header">
        <Link to="/" className="brand">
          OmniStore
        </Link>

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

      <Routes>
        <Route
          path="/"
          element={
            <main className="main-content">
              {loading && <p className="status-message">Loading products...</p>}

              {!loading && error && (
                <p className="error-message">
                  Could not load products: {error}
                </p>
              )}

              {!loading && !error && (
                <div className="product-grid">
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
                </div>
              )}
            </main>
          }
        />

        <Route
          path="/product/:id"
          element={<ProductDetail onAddToCart={handleAddToCart} />}
        />

        <Route
          path="*"
          element={
            <section className="not-found">
              <h2>404 - Page Not Found</h2>
              <p>That page does not exist.</p>
              <Link to="/" className="back-link">
                ← Back to home
              </Link>
            </section>
          }
        />
      </Routes>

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
                  <button
                    type="button"
                    className="print-cart-btn"
                    onClick={() => window.print()}
                  >
                    Print Summary
                  </button>
                </div>
              </>
            )}
          </aside>
        </div>
      )}
    </div>
  );
}
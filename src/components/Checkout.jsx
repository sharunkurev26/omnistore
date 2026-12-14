import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

const INITIAL_FORM = {
  name: "",
  phone: "",
  address: "",
  pincode: "",
};

export default function Checkout() {
  const { cart, subtotal, clearCart } = useCart();
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [orderInfo, setOrderInfo] = useState(null);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  }

  function validate() {
    const nextErrors = {};
    const cleanPhone = form.phone.replace(/\s+/g, "");
    const cleanPincode = form.pincode.trim();

    if (!form.name.trim()) {
      nextErrors.name = "Full name is required.";
    }
    if (!/^\d{10}$/.test(cleanPhone)) {
      nextErrors.phone = "Enter a valid 10-digit phone number.";
    }
    if (!form.address.trim()) {
      nextErrors.address = "Delivery address is required.";
    }
    if (!/^\d{6}$/.test(cleanPincode)) {
      nextErrors.pincode = "Enter a valid 6-digit pincode.";
    }

    return nextErrors;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (cart.length === 0) return;

    const foundErrors = validate();
    if (Object.keys(foundErrors).length > 0) {
      setErrors(foundErrors);
      return;
    }

    const orderNumber = `ORD-${Date.now().toString().slice(-6)}-${Math.floor(
      100 + Math.random() * 900
    )}`;

    setOrderInfo({
      orderNumber,
      customerName: form.name.trim(),
      pincode: form.pincode.trim(),
      total: subtotal,
    });
    clearCart();
    setForm(INITIAL_FORM);
    setErrors({});
  }

  if (orderInfo) {
    return (
      <section className="checkout-confirmation">
        <h2>Order placed</h2>
        <p>Thank you, {orderInfo.customerName}. Your practice order is confirmed.</p>
        <p>
          <strong>Order ID:</strong> {orderInfo.orderNumber}
        </p>
        <p>
          <strong>Delivery Pincode:</strong> {orderInfo.pincode}
        </p>
        <p>
          <strong>Total Paid (Demo):</strong> ${orderInfo.total.toFixed(2)}
        </p>
        <Link to="/">Back to store</Link>
      </section>
    );
  }

  if (cart.length === 0) {
    return (
      <section className="checkout-empty">
        <h2>Checkout</h2>
        <p>Your cart is empty. Add items before checking out.</p>
        <Link to="/">Browse products</Link>
      </section>
    );
  }

  return (
    <section className="checkout-page">
      <h2>Checkout</h2>
      <div className="checkout-grid">
        <form onSubmit={handleSubmit} noValidate>
          <div className="field">
            <label htmlFor="name">Name</label>
            <input
              id="name"
              name="name"
              type="text"
              value={form.name}
              onChange={handleChange}
            />
            {errors.name && <span className="error-text">{errors.name}</span>}
          </div>

          <div className="field">
            <label htmlFor="phone">Phone (10 digits)</label>
            <input
              id="phone"
              name="phone"
              type="tel"
              value={form.phone}
              onChange={handleChange}
            />
            {errors.phone && <span className="error-text">{errors.phone}</span>}
          </div>

          <div className="field">
            <label htmlFor="address">Address</label>
            <textarea
              id="address"
              name="address"
              rows="3"
              value={form.address}
              onChange={handleChange}
            />
            {errors.address && <span className="error-text">{errors.address}</span>}
          </div>

          <div className="field">
            <label htmlFor="pincode">Pincode (6 digits)</label>
            <input
              id="pincode"
              name="pincode"
              type="text"
              maxLength={6}
              value={form.pincode}
              onChange={handleChange}
            />
            {errors.pincode && <span className="error-text">{errors.pincode}</span>}
          </div>

          <button type="submit">Place Order</button>
        </form>

        <aside className="order-summary">
          <h3>Order Summary</h3>
          <ul>
            {cart.map((item) => (
              <li key={item.id}>
                <span>
                  {item.title} × {item.qty}
                </span>
                <span>${(item.price * item.qty).toFixed(2)}</span>
              </li>
            ))}
          </ul>
          <p>
            <strong>Total:</strong> ${subtotal.toFixed(2)}
          </p>
        </aside>
      </div>
    </section>
  );
}
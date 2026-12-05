export default function Cart({ cart, totalPrice, onUpdateQty, onRemove }) {
  return (
    <aside className="cart-panel">
      <h2>Your Cart</h2>

      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <ul className="cart-list">
            {cart.map((item) => (
              <li key={item.id} className="cart-item">
                <div>
                  <strong>{item.title}</strong>
                  <p>
                    {item.price.toLocaleString("en-IN", {
                      style: "currency",
                      currency: "INR",
                    })}{" "}
                    × {item.qty}
                  </p>
                </div>

                <div className="cart-actions">
                  <button onClick={() => onUpdateQty(item.id, -1)}>-</button>
                  <span>{item.qty}</span>
                  <button onClick={() => onUpdateQty(item.id, 1)}>+</button>
                  <button onClick={() => onRemove(item.id)}>Remove</button>
                </div>
              </li>
            ))}
          </ul>

          <hr />
          <div className="cart-total">
            <strong>
              Total:{" "}
              {totalPrice.toLocaleString("en-IN", {
                style: "currency",
                currency: "INR",
              })}
            </strong>
          </div>
        </>
      )}
    </aside>
  );
}
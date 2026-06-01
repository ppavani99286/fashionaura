function Cart({ cart, removeFromCart }) {
  const total = cart.reduce(
    (sum, item) => sum + item.price,
    0
  );

  return (
    <section id="cart" className="cart-section">
      <h2>Your Cart</h2>

      {cart.length === 0 ? (
        <p>No items added yet.</p>
      ) : (
        <>
          {cart.map((item, index) => (
            <div className="cart-item" key={index}>
              <span>
                {item.name} - ₹{item.price}
              </span>

              <button
                onClick={() => removeFromCart(index)}
              >
                Remove
              </button>
            </div>
          ))}

          <h3>Total: ₹{total}</h3>
        </>
      )}
    </section>
  );
}

export default Cart;
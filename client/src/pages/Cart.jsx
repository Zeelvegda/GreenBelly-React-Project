import { useCart } from '../context/CartContext.jsx';
import { Link } from 'react-router-dom';

function Cart() {
  const { items, total, removeItem, updateQuantity, clearCart } = useCart();

  if (!items.length) {
    return (
      <section className="page-section empty-state">
        <h2>Your cart is empty</h2>
        <p>Browse the menu to add fresh items to your order.</p>
        <Link to="/menu" className="primary-button">
          Browse Menu
        </Link>
      </section>
    );
  }

  return (
    <section className="page-section">
      <div className="section-header">
        <h2>Shopping Cart</h2>
        <p>Review your selections before checkout.</p>
      </div>
      <div className="cart-table">
        <div className="cart-row header">
          <span>Item</span>
          <span>Quantity</span>
          <span>Price</span>
          <span />
        </div>
        {items.map((item) => (
          <div key={item.id} className="cart-row">
            <span>{item.name}</span>
            <span>
              <input
                type="number"
                min="1"
                value={item.quantity}
                onChange={(e) => updateQuantity(item.id, Number(e.target.value))}
              />
            </span>
            <span>₹{(item.price * item.quantity).toFixed(2)}</span>
            <button onClick={() => removeItem(item.id)} className="ghost-button">
              Remove
            </button>
          </div>
        ))}
      </div>
      <div className="cart-summary">
        <div>
          <h3>Total</h3>
          <strong>₹{total.toFixed(2)}</strong>
        </div>
        <div className="cart-actions">
          <button onClick={clearCart} className="ghost-button">
            Clear Cart
          </button>
          <Link to="/checkout" className="primary-button">
            Checkout
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Cart;

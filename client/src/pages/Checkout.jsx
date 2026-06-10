import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';

function Checkout() {
  const { items, total, clearCart } = useCart();
  const [form, setForm] = useState({ name: '', address: '', phone: '' });
  const navigate = useNavigate();

  const handleCheckout = (event) => {
    event.preventDefault();
    clearCart();
    navigate('/');
  };

  return (
    <section className="page-section">
      <div className="section-header">
        <h2>Checkout</h2>
        <p>Complete your order and choose delivery details.</p>
      </div>
      <div className="checkout-grid">
        <form className="checkout-form" onSubmit={handleCheckout}>
          <label>
            Full name
            <input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
          </label>
          <label>
            Delivery address
            <textarea
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              required
            />
          </label>
          <label>
            Phone number
            <input
              type="tel"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              required
            />
          </label>
          <button type="submit" className="primary-button">
            Place order
          </button>
        </form>
        <aside className="checkout-summary">
          <h3>Order Summary</h3>
          <p>{items.length} items</p>
          <strong>Total ₹{total.toFixed(2)}</strong>
        </aside>
      </div>
    </section>
  );
}

export default Checkout;

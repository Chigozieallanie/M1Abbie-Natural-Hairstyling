import React from 'react';
import { useCart } from '../context/CartContext';

const phoneNumber = '256779232612';

export default function CartDrawer({ isOpen, onClose }) {
  const { cartItems, removeFromCart, updateQty, clearCart } = useCart();

  const handleCheckout = () => {
    if (cartItems.length === 0) return;
    const lines = cartItems
      .map((i) => `\u2022 ${i.name} x${i.qty} (${i.price})`)
      .join('%0A');
    const msg = `Hello Miabbie! I'd like to book the following:%0A%0A${lines}%0A%0APlease let me know your availability.`;
    window.open(`https://wa.me/${phoneNumber}?text=${msg}`, '_blank');
  };

  return (
    <>
      <div
        className={`mb-cart-overlay ${isOpen ? 'open' : ''}`}
        onClick={onClose}
      />
      <aside className={`mb-cart-drawer ${isOpen ? 'open' : ''}`}>
        <div className="mb-cart-drawer-header">
          <h3>Your Selections</h3>
          <button className="mb-cart-close" onClick={onClose} aria-label="Close cart">
            &times;
          </button>
        </div>

        {cartItems.length === 0 ? (
          <p className="mb-cart-empty">
            No styles selected yet. Browse Services and tap &ldquo;Add to
            Cart&rdquo; on any style you like.
          </p>
        ) : (
          <>
            <ul className="mb-cart-list">
              {cartItems.map((item) => (
                <li key={item.name} className="mb-cart-item">
                  <div className="mb-cart-item-info">
                    <span className="mb-cart-item-name">{item.name}</span>
                    <span className="mb-cart-item-price">{item.price}</span>
                  </div>
                  <div className="mb-cart-item-controls">
                    <button onClick={() => updateQty(item.name, item.qty - 1)}>
                      &minus;
                    </button>
                    <span>{item.qty}</span>
                    <button onClick={() => updateQty(item.name, item.qty + 1)}>
                      +
                    </button>
                    <button
                      className="mb-cart-remove"
                      onClick={() => removeFromCart(item.name)}
                    >
                      Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mb-cart-footer">
              <button className="btn-cta" onClick={handleCheckout}>
                Book via WhatsApp
              </button>
              <button className="mb-cart-clear" onClick={clearCart}>
                Clear all
              </button>
            </div>
          </>
        )}
      </aside>
    </>
  );
}

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import CartDrawer from './CartDrawer';

export default function Header() {
  const [cartOpen, setCartOpen] = useState(false);
  const { cartCount } = useCart();
  const { currentUser, logout } = useAuth();

  return (
    <>
      <header className="site-header">
        <div className="brand">MiAbbie Natural Hairstyling</div>

        <nav className="nav">
          {/* Everyone can see Home */}
          <Link to="/">Home</Link>

          {/* Only logged-in users can see these */}
          {currentUser && (
            <>
              <Link to="/services">Services</Link>
              <Link to="/gallery">Gallery</Link>
              <Link to="/contact">Contact</Link>

              <button
                className="mb-cart-icon-btn"
                onClick={() => setCartOpen(true)}
                aria-label="Open cart"
              >
                🛒
                {cartCount > 0 && (
                  <span className="mb-cart-badge">{cartCount}</span>
                )}
              </button>
            </>
          )}

          {/* Login / Logout */}
          {currentUser ? (
            <button className="nav-auth-btn" onClick={logout}>
              Log Out
            </button>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/signup">Sign Up</Link>
            </>
          )}
        </nav>
      </header>

      {/* Cart drawer only when logged in */}
      {currentUser && (
        <CartDrawer
          isOpen={cartOpen}
          onClose={() => setCartOpen(false)}
        />
      )}
    </>
  );
}
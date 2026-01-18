import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import CartModal from './CartModal';

const Header = () => {
  const location = useLocation();
  const { getCartItemCount } = useCart();
  const [isCartOpen, setIsCartOpen] = React.useState(false);
  const cartItemCount = getCartItemCount();

  const isActive = (path) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <>
      <header>
        <div className="container">
          <h1 className="logo">
            <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>
              🛍️ Zero Store
            </Link>
          </h1>
          <nav>
            <ul>
              <li>
                <Link to="/" className={isActive('/') ? 'active' : ''}>
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/#products"
                  className={isActive('/products') ? 'active' : ''}
                >
                  Products
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className={isActive('/about') ? 'active' : ''}
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className={isActive('/contact') ? 'active' : ''}
                >
                  Contact
                </Link>
              </li>
            </ul>
          </nav>
          <div className="cart-icon">
            <button
              className="cart-button"
              onClick={() => setIsCartOpen(true)}
            >
              🛒 Cart <span className="cart-count">{cartItemCount}</span>
            </button>
          </div>
        </div>
      </header>
      <CartModal isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
};

export default Header;

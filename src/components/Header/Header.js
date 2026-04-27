import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { FiShoppingCart, FiMenu, FiX } from 'react-icons/fi';
import './Header.css';
import SearchBar from '../SearchBar/SearchBar';

const Header = () => {
  const { getCartCount } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="header">
      <div className="header__container">
        <Link to="/" className="header__logo">
          <span className="header__logo-icon">BM</span>
          <span className="header__logo-text">BuildMart</span>
        </Link>

        <nav className={`header__nav ${isMenuOpen ? 'header__nav--open' : ''}`}>
          <Link
            to="/"
            className={`header__nav-link ${location.pathname === '/' ? 'header__nav-link--active' : ''}`}
            onClick={() => setIsMenuOpen(false)}
          >
            Products
          </Link>
          <Link
            to="#"
            className={`header__nav-link`}
            onClick={() => setIsMenuOpen(false)}
          >
            Categories
          </Link>
          <Link
            to="#"
            className={`header__nav-link`}
            onClick={() => setIsMenuOpen(false)}
          >
            Deals
          </Link>
          <Link
            to="#"
            className={`header__nav-link`}
            onClick={() => setIsMenuOpen(false)}
          >
            About
          </Link>
        </nav>

        <SearchBar />

        <Link to="/cart" className="header__cart">
          <FiShoppingCart size={24} />
          {getCartCount() > 0 && (
            <span className="header__cart-badge">{getCartCount()}</span>
          )}
        </Link>
        
        <button className="header__menu-toggle" onClick={toggleMenu}>
          {isMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
        
      </div>
    </header>
  );
};

export default Header;
import React from 'react';
import './header.css';
import { FaShoppingCart } from 'react-icons/fa';

interface HeaderProps {
  cartCount: number;
  onCartClick: () => void;
  onCatalogClick: () => void;
  onMainClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ cartCount, onCartClick, onCatalogClick, onMainClick }) => {
  return (
    <header className="header">
      <div className="container">
        <h1 className="logo">STICKERS</h1>
        <nav className="nav">
          <a
            href="#"
            className="nav-link"
            onClick={e => {
              e.preventDefault();
              onMainClick();
            }}
          >
            Главная
          </a>
          <a
            href="#"
            className="nav-link"
            onClick={e => {
              e.preventDefault();
              onCatalogClick();
            }}
          >
            Каталог
          </a>
          <button className="cart-button" onClick={onCartClick}>
            <FaShoppingCart className="cart-icon" />
            {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;


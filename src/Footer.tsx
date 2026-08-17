import React from 'react';
import { FaInstagram, FaTelegramPlane, FaVk } from 'react-icons/fa';
import './Footer.css';

const Footer: React.FC = () => (
  <footer className="site-footer">
    <div className="footer-content">
      <div className="footer-section">
        <h4>О нас</h4>
        <p>Магазин авторских стикерпаков</p>
      </div>
      <div className="footer-section">
        <h4>Контакты</h4>
        <p>Email: alinaasievskaya@gmail.com</p>
        <p>Телефон: +375 (29) 584-99-96</p>
      </div>
      <div className="footer-section">
        <h4>Соцсети</h4>
        <div className="social-links">
          <a href="https://www.instagram.com" aria-label="Instagram" target="_blank" rel="noopener noreferrer">
            <FaInstagram size={24} />
          </a>
          <a href="https://www.telegram.com" aria-label="Telegram" target="_blank" rel="noopener noreferrer">
            <FaTelegramPlane size={24} />
          </a>
          <a href="https://www.vk.com" aria-label="VK" target="_blank" rel="noopener noreferrer">
            <FaVk size={24} />
          </a>
        </div>
      </div>
    </div>
    <div className="footer-bottom">
      <p>© 2025 StickersShop Все права защищены</p>
    </div>
  </footer>
);

export default Footer;

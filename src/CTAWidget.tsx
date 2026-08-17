import React, { useState } from 'react';
import './CTAWidget.css';

const CTAWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={`cta-widget ${isOpen ? 'open' : ''}`}>
      {!isOpen ? (
        <button className="cta-toggle" onClick={() => setIsOpen(true)}>
          Не нашли что хотели?
        </button>
      ) : (
        <div className="cta-popup">
          <button className="cta-close" onClick={() => setIsOpen(false)}>×</button>
          <h3>Эксклюзивные стикеры</h3>
          <p>
            Закажите <span className="highlight">стикеры по своему дизайну</span>!<br />
            Мы создадим уникальный стикерпак в личных сообщениях.
          </p>
          <a 
            href="https://www.instagram.com/asnvll?igsh=eGh3dXRtZTM0ZHY1" 
            className="cta-button"
            target="_blank"
            rel="noopener noreferrer"
          >
            Заказать в Instagram ✍️
          </a>
        </div>
      )}
    </div>
  );
};

export default CTAWidget;

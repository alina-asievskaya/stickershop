import React from 'react';
import type { Product } from './types';
import './quickView.css';

interface QuickViewModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
  isInCart: boolean;
}

const QuickViewModal: React.FC<QuickViewModalProps> = ({
  product,
  isOpen,
  onClose,
  onAddToCart,
  isInCart,
}) => {
  if (!isOpen || !product) return null;

  const finalPrice = product.discount
    ? product.price * (1 - product.discount / 100)
    : product.price;

  return (
    <div className={`quickview-overlay ${isOpen ? 'visible' : ''}`} onClick={onClose}>
      <div className="quickview-modal" onClick={(e) => e.stopPropagation()}>
        <button className="quickview-close-btn" onClick={onClose}>
          &times;
        </button>

        <div className="quickview-left">
          <img src={product.image} alt={product.name} className="quickview-image" />
          {product.discount && (
            <div className="quickview-discount-badge">
              -{product.discount}%
            </div>
          )}
        </div>

        <div className="quickview-right">
          <div className="quickview-product-header">
            <h2 className="quickview-product-title">{product.name}</h2>
          </div>

          <div className="quickview-price-container">
            {product.discount && (
              <span className="quickview-original-price">
                {product.price.toFixed(2)} Br
              </span>
            )}
            <span className="quickview-final-price">
              {finalPrice.toFixed(2)} Br
            </span>
          </div>

          <p className="quickview-product-description">{product.description}</p>

          <div className="quickview-product-actions">
            <button
              className={`quickview-add-to-cart-btn ${isInCart ? 'in-cart' : ''}`}
              onClick={() => !isInCart && onAddToCart(product)}
              disabled={isInCart}
            >
              {isInCart ? 'В корзине' : 'В корзину'}
            </button>
          </div>

          <div className="quickview-product-meta">
            <div className="quickview-meta-item">
              <span className="quickview-meta-icon">🚚</span>
              <span>Доставка в течение 7 дней по Беларуси</span>
            </div>
            <div className="quickview-meta-item">
              <span className="quickview-meta-icon">🔄</span>
              <span>Возврат в течение 14 дней</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickViewModal;

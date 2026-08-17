import React, { useState } from 'react';
import type { Product } from './types';
import './productCard.css';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product, quantity?: number) => void;
  onQuickView: (product: Product) => void;
  isInCart: boolean;
}


const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart, onQuickView, isInCart }) => {
  const [quantity, setQuantity] = useState(1);

  const handleIncrement = () => setQuantity(prev => prev + 1);
  const handleDecrement = () => {
    if (quantity > 1) setQuantity(prev => prev - 1);
  };

  const finalPrice = product.discount
    ? product.price * (1 - product.discount / 100)
    : product.price;

  return (
    <div className="product-card" onClick={() => onQuickView(product)}>
      <div className="product-image-container">
        <img src={product.image} alt={product.name} className="product-image" />
        {product.discount && (
          <div className="discount-badge">-{product.discount}%</div>
        )}
      </div>
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <div className="product-price">
          {product.discount && (
            <span className="original-price">{product.price} Br</span>
          )}
          <span className="final-price">{finalPrice.toFixed(2)} Br</span>
        </div>
        <div className="product-actions">
  <div className="quantity-selector-wrapper">
    <div className={`quantity-selector ${isInCart ? 'hidden-placeholder' : ''}`}>
      <button onClick={(e) => { e.stopPropagation(); handleDecrement(); }} className="quantity-btn">-</button>
      <span className="quantity">{quantity}</span>
      <button onClick={(e) => { e.stopPropagation(); handleIncrement(); }} className="quantity-btn">+</button>
    </div>
  </div>

  <button 
    onClick={(e) => {
      e.stopPropagation();
      onAddToCart(product, quantity);
    }}
    className={`add-to-cart-btn ${isInCart ? 'in-cart' : ''}`}
    disabled={isInCart}
  >
    {isInCart ? 'В корзине' : 'В корзину'}
  </button>
</div>


      </div>
    </div>
  );
};

export default ProductCard;

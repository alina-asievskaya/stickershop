import React, { useState } from 'react';
import ProductCard from './ProductCard';
import type { Product, CartItem } from './types';
import { mockProducts } from './Products';
import './mainPage.css';

type MainPageProps = {
  addToCart: (product: Product) => void;
  cartItems: CartItem[];
  onViewAll: () => void;
  onQuickView: (product: Product) => void;
};

const MainPage: React.FC<MainPageProps> = ({ addToCart, cartItems, onViewAll, onQuickView }) => {
  const [hoveredProduct, setHoveredProduct] = useState<number | null>(null);
  const discountedProducts = mockProducts.filter(product => product.discount);

  const isInCart = (productId: number) => cartItems.some(item => item.id === productId);

  return (
    <main className="main-content">
      <div className="discount-banner">
        <div className="discount-content">
          <h2>СКИДКИ ДО 25% НА ТОП СТИКЕРПАКИ</h2>
          <p className="discount-timer">Выбирайте из топовых коллекций и экономьте с каждой покупкой</p>
          <button 
            className="view-all-btn pulse" 
            onClick={onViewAll}
          >
            СМОТРЕТЬ ВСЕ <span className="arrow">→</span>
          </button>
        </div>
        <div className="discount-decoration">
          <div className="floating-sticker"></div>
          <div className="floating-sticker"></div>
          <div className="floating-sticker"></div>
        </div>
      </div>

      <div className="products-grid">
        {discountedProducts.map(product => (
          <div 
            key={product.id}
            className={`product-wrapper ${hoveredProduct === product.id ? 'hovered' : ''}`}
            onMouseEnter={() => setHoveredProduct(product.id)}
            onMouseLeave={() => setHoveredProduct(null)}
          >
            <ProductCard
              product={product}
              onAddToCart={addToCart}
              isInCart={isInCart(product.id)}
              onQuickView={onQuickView}
            />
          </div>
        ))}
      </div>
    </main>
  );
};

export default MainPage;

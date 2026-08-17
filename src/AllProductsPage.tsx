import React, { useState } from 'react';
import ProductCard from './ProductCard';
import type { Product, CartItem, FilterOption } from './types';
import { mockProducts } from './Products';
import './allProductsPage.css';

interface AllProductsPageProps {
  addToCart: (product: Product) => void;
  cartItems: CartItem[];
  onQuickView: (product: Product) => void;
}

const filterOptions: FilterOption[] = [
  { id: 'all', label: 'Все', value: 'all' },
  { id: 'animals', label: 'Животные', value: 'animals' },
  { id: 'cartoons', label: 'Мультфильмы', value: 'cartoons' },
  { id: 'series', label: 'Сериалы', value: 'series' },
  { id: 'belarus', label: 'Белорусские суверниры', value: 'belarus' }
];

const AllProductsPage: React.FC<AllProductsPageProps> = ({
  addToCart,
  cartItems,
  onQuickView
}) => {
  const [activeFilter, setActiveFilter] = useState<string>('all');

  const filteredProducts = activeFilter === 'all'
    ? mockProducts
    : mockProducts.filter(product => product.category === activeFilter);

  const isInCart = (productId: number) => cartItems.some(item => item.id === productId);

  return (
    <main className="all-products-container">
      <div className="filter-menu-wrapper">
        {filterOptions.map(filter => (
          <button
            key={filter.id}
            className={`filter-button ${activeFilter === filter.id ? 'active' : ''}`}
            onClick={() => setActiveFilter(filter.id)}
            aria-label={`Фильтр: ${filter.label}`}
          >
            {filter.label}
          </button>
        ))}
      </div>

      <div className="products-grid">
        {filteredProducts.map(product => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={addToCart}
            isInCart={isInCart(product.id)}
            onQuickView={onQuickView}
          />
        ))}
      </div>
    </main>
  );
};

export default AllProductsPage;

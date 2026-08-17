import React, { useState } from 'react';
import Header from './Header';
import MainPage from './MainPage';
import AllProductsPage from './AllProductsPage';
import Cart from './Cart';
import Footer from './Footer';
import CTAWidget from './CTAWidget';
import QuickViewModal from './QuickViewModal';
import type { CartItem, Product } from './types';
import './global.css';

type Page = 'main' | 'catalog';

const App: React.FC = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [currentPage, setCurrentPage] = useState<Page>('main');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);

  const addToCart = (product: Product, quantity: number = 1) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prevCart, { ...product, quantity }];
    });
  };
  

  const removeFromCart = (productId: number) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId: number, newQuantity: number) => {
    if (newQuantity < 1) {
      removeFromCart(productId);
      return;
    }
    setCart(prevCart =>
      prevCart.map(item =>
        item.id === productId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const closeQuickView = () => {
    setQuickViewProduct(null);
    setIsQuickViewOpen(false);
  };

  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);

  return (
    <div className="app">
      <Header
        cartCount={cart.length}
        onCartClick={() => (isCartOpen ? closeCart() : openCart())}
        onCatalogClick={() => setCurrentPage('catalog')}
        onMainClick={() => setCurrentPage('main')}
      />

      {currentPage === 'catalog' && (
        <AllProductsPage
          addToCart={addToCart}
          cartItems={cart}
          onQuickView={(product) => {
            setQuickViewProduct(product);
            setIsQuickViewOpen(true);
          }}
        />
      )}

      {currentPage === 'main' && (
        <MainPage
          addToCart={addToCart}
          cartItems={cart}
          onViewAll={() => setCurrentPage('catalog')}
          onQuickView={(product) => {
            setQuickViewProduct(product);
            setIsQuickViewOpen(true);
          }}
        />
      )}

      {isCartOpen && (
        <Cart
          cartItems={cart}
          onUpdateQuantity={updateQuantity}
          onRemoveItem={removeFromCart}
          onClose={closeCart}
        />
      )}

      {isQuickViewOpen && quickViewProduct && (
        <QuickViewModal
          product={quickViewProduct}
          isOpen={isQuickViewOpen}
          onClose={closeQuickView}
          onAddToCart={addToCart}
          isInCart={cart.some((item) => item.id === quickViewProduct.id)}
        />
      )}

      <Footer />
      <CTAWidget />
    </div>
  );
};

export default App;

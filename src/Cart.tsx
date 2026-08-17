import React, { useState } from 'react';
import type { CartItem } from './types';
import './cart.css';

interface CartProps {
  cartItems: CartItem[];
  onUpdateQuantity: (productId: number, quantity: number) => void;
  onRemoveItem: (productId: number) => void;
  onClose: () => void;
}

const Cart: React.FC<CartProps> = ({ cartItems, onUpdateQuantity, onRemoveItem, onClose }) => {
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    address: ''
  });

  const total = cartItems.reduce(
    (sum, item) => sum + (item.price * (item.discount ? (1 - item.discount / 100) : 1) * item.quantity),
    0
  );

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleCheckout = () => {
    if (cartItems.length === 0) return;
    setIsCheckoutOpen(true);
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setOrderSuccess(true);
  };

  const closeOrderModal = () => {
    setIsCheckoutOpen(false);
    setOrderSuccess(false);
    setFormData({
      firstName: '',
      lastName: '',
      address: ''
    });
    if (orderSuccess) {
      cartItems.forEach(item => onRemoveItem(item.id));
      onClose();
    }
  };

  return (
    <div className="cart-overlay">
      <div className="cart-container">
        <div className="cart-header">
          <h2>Корзина</h2>
          <button onClick={onClose} className="close-cart">×</button>
        </div>
        {cartItems.length === 0 ? (
          <div className="empty-cart">Корзина пуста</div>
        ) : (
          <>
            <div className="cart-items">
              {cartItems.map(item => {
                const itemPrice = item.price * (item.discount ? (1 - item.discount / 100) : 1);
                return (
                  <div key={item.id} className="cart-item">
                    <img src={item.image} alt={item.name} className="cart-item-image" />
                    <div className="cart-item-info">
                      <h4>{item.name}</h4>
                      <div className="cart-item-price">
                        {itemPrice.toFixed(2)} Br × {item.quantity} = {(itemPrice * item.quantity).toFixed(2)} Br
                      </div>
                      <div className="cart-item-actions">
                        <div className="quantity-selector">
                          <button 
                            onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                            className="quantity-btn"
                          >
                            -
                          </button>
                          <span className="quantity">{item.quantity}</span>
                          <button 
                            onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                            className="quantity-btn"
                          >
                            +
                          </button>
                        </div>
                        <button 
                          onClick={() => onRemoveItem(item.id)}
                          className="remove-btn"
                        >
                          Удалить
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="cart-footer">
              <div className="cart-total">
                Итого: {total.toFixed(2)} Br
              </div>
              <button 
                onClick={handleCheckout} 
                className="checkout-btn"
                disabled={cartItems.length === 0}
              >
                Оформить заказ
              </button>
            </div>
          </>
        )}
      </div>

      {isCheckoutOpen && (
        <div className="modal-overlay">
          <div className="checkout-modal">
            {!orderSuccess ? (
              <>
                <h2>Оформление заказа</h2>
                <form onSubmit={handleSubmitOrder}>
                  <div className="form-group">
                    <label htmlFor="firstName">Имя:</label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="lastName">Фамилия:</label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="address">Адрес доставки:</label>
                    <input
                      type="text"
                      id="address"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="modal-buttons">
                    <button type="button" onClick={closeOrderModal} className="cancel-btn">
                      Отмена
                    </button>
                    <button type="submit" className="submit-btn">
                      Подтвердить заказ
                    </button>
                  </div>
                </form>
              </>
            ) : (
              <div className="order-success">
                <h2>Заказ успешно оформлен!</h2>
                <div className="order-summary">
                  <h3>Детали заказа:</h3>
                  <ul>
                    {cartItems.map(item => (
                      <li key={item.id}>
                        {item.name} - {item.quantity} × {item.price.toFixed(2)} Br = {(item.quantity * item.price).toFixed(2)} Br
                      </li>
                    ))}
                  </ul>
                  <div className="order-total">
                    <strong>Итого: {total.toFixed(2)} Br</strong>
                  </div>
                </div>
                <div className="delivery-info">
                  <p>Заказ будет доставлен по адресу:</p>
                  <p>
                    {formData.firstName} {formData.lastName}, {formData.address}
                  </p>
                </div>
                <button 
                  onClick={closeOrderModal} 
                  className="close-success-btn"
                >
                  Закрыть
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
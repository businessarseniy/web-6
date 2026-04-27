import React from 'react';
import { useCart } from '../../context/CartContext';
import { FiTrash2, FiMinus, FiPlus } from 'react-icons/fi';
import './CartItem.css';

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();

  const handleQuantityChange = (newQuantity) => {
    updateQuantity(item.id, newQuantity);
  };

  return (
    <div className="cart-item">
      <img src={item.images[0]} alt={item.name} className="cart-item__image" />
      
      <div className="cart-item__info">
        <h3 className="cart-item__name">{item.name}</h3>
        <p className="cart-item__category">{item.category}</p>
        <div className="cart-item__price">${item.price.toFixed(2)}</div>
      </div>
      
      <div className="cart-item__actions">
        <div className="cart-item__quantity">
          <button
            className="cart-item__qty-btn"
            onClick={() => handleQuantityChange(item.quantity - 1)}
          >
            <FiMinus size={16} />
          </button>
          <span className="cart-item__qty-value">{item.quantity}</span>
          <button
            className="cart-item__qty-btn"
            onClick={() => handleQuantityChange(item.quantity + 1)}
          >
            <FiPlus size={16} />
          </button>
        </div>
        
        <div className="cart-item__total">
          ${(item.price * item.quantity).toFixed(2)}
        </div>
        
        <button
          className="cart-item__remove-btn"
          onClick={() => removeFromCart(item.id)}
        >
          <FiTrash2 size={18} />
        </button>
      </div>
    </div>
  );
};

export default CartItem;
import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import CartItem from '../../components/CartItem/CartItem';
import PromoCode from '../../components/PromoCode/PromoCode';
import { FiArrowLeft } from 'react-icons/fi';
import './Cart.css';

const Cart = () => {
  const { cart, getCartCount, getCartTotal, clearCart } = useCart();
  const { subtotal, discount, total, tax } = getCartTotal();

  if (cart.items.length === 0) {
    return (
      <div className="cart-empty">
        <div className="cart-empty__content">
          <span className="cart-empty__icon">🛒</span>
          <h2 className="cart-empty__title">Your cart is empty</h2>
          <p className="cart-empty__text">Looks like you haven't added any items to your cart yet.</p>
          <Link to="/" className="cart-empty__link">
            Back to Catalog
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart">
      <div className="cart__container">
        <Link to="/" className="cart__back">
          <FiArrowLeft size={20} />
          <span>Continue Shopping</span>
        </Link>
        
        <div className="cart__layout">
          <div className="cart__items">
            <div className="cart__header">
              <h1 className="cart__title">Shopping Cart</h1>
              <span className="cart__count">{getCartCount()} items</span>
            </div>
            
            <div className="cart__list">
              {cart.items.map(item => (
                <CartItem key={item.id} item={item} />
              ))}
            </div>
            
            <button className="cart__clear-btn" onClick={clearCart}>
              Clear Cart
            </button>
          </div>
          
          <div className="cart__summary">
            <h2 className="cart__summary-title">Order Summary</h2>
            
            <div className="cart__summary-row">
              <span>Subtotal</span>
              <span>${subtotal}</span>
            </div>

            <div className="cart__summary-row">
              <span>Tax (8%)</span>
              <span>${tax}</span>
            </div>
            
            {parseFloat(discount) > 0 && (
              <div className="cart__summary-row cart__summary-row--discount">
                <span>Discount ({cart.discount_percentage}%)</span>
                <span>-${discount}</span>
              </div>
            )}
            
            <div className="cart__summary-divider"></div>
            
            <div className="cart__summary-row cart__summary-row--total">
              <span>Total</span>
              <span>${total}</span>
            </div>
            
            <PromoCode />
            
            <button className="cart__checkout-btn">
              Proceed to Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
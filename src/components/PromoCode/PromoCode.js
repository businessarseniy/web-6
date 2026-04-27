import React, { useState } from 'react';
import { useCart } from '../../context/CartContext';
import { FiTag } from 'react-icons/fi';
import './PromoCode.css';

const PromoCode = () => {
  const [code, setCode] = useState('');
  const { cart, applyPromo, clearPromo } = useCart();

  const handleApply = () => {
    if (code.trim()) {
      applyPromo(code.trim().toUpperCase());
    }
  };

  return (
    <div className="promo">
      <div className="promo__input-group">
        <FiTag className="promo__icon" size={20} />
        <input
          type="text"
          className="promo__input"
          placeholder="Enter promo code"
          value={code}
          onChange={(e) => setCode(e.target.value)}
        />
        {cart.promoCode ? (
          <button className="promo__apply-btn promo__apply-btn--remove" onClick={clearPromo}>
            Remove
          </button>
        ) : (
          <button className="promo__apply-btn" onClick={handleApply}>
            Apply
          </button>
        )}
      </div>
      
      {cart.promoError && (
        <p className="promo__error">{cart.promoError}</p>
      )}
      
      {cart.promoCode && !cart.promoError && (
        <p className="promo__success">
          Promo code "{cart.promoCode}" applied! {cart.discount}% discount.
        </p>
      )}
    </div>
  );
};

export default PromoCode;
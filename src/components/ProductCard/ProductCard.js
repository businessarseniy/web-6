import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { FiShoppingCart, FiStar } from 'react-icons/fi';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const { addToCart, cart } = useCart();
  
  const isInCart = cart.items.some(item => item.id === product.id);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
  };

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <FiStar
          key={i}
          className={`product-card__star ${i <= rating ? 'product-card__star--filled' : ''}`}
        />
      );
    }
    return stars;
  };

  return (
    <div className="product-card">
      <Link to={`/product/${product.id}`} className="product-card__link">
        <div className="product-card__image-wrapper">
          <img
            src={product.images[0]}
            alt={product.name}
            className="product-card__image"
            loading="lazy"
          />
          {isInCart && (
            <span className="product-card__in-cart-badge">In Cart</span>
          )}
        </div>
        
        <div className="product-card__content">
          <span className="product-card__category">{product.category}</span>
          <h3 className="product-card__name">{product.name}</h3>
          
          <div className="product-card__rating">
            <div className="product-card__stars">
              {renderStars(product.rating)}
            </div>
            <span className="product-card__rating-value">({product.rating})</span>
          </div>
          
          <div className="product-card__price">${product.price.toFixed(2)}</div>
        </div>
      </Link>
      
      <button
        className={`product-card__add-btn ${isInCart ? 'product-card__add-btn--in-cart' : ''}`}
        onClick={handleAddToCart}
        disabled={!product.inStock}
        title={product.inStock ? '' : 'Нет в наличии'}
      >
        <FiShoppingCart size={18} />
        <span>{product.inStock ? (isInCart ? 'In Cart' : 'Add to Cart') : 'Out of Stock'}</span>
      </button>
    </div>
  );
};

export default ProductCard;
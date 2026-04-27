import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import ProductSlider from '../../components/ProductSlider/ProductSlider';
import { FiShoppingCart, FiStar, FiChevronDown, FiChevronUp, FiArrowLeft } from 'react-icons/fi';
import productsData from '../../data/products.json';
import './Product.css';

const Product = () => {
  const { id } = useParams();
  const { addToCart, cart } = useCart();
  const [isDescriptionOpen, setIsDescriptionOpen] = useState(false);
  
  const product = productsData.products.find(p => p.id === parseInt(id));
  
  if (!product) {
    return (
      <div className="product-not-found">
        <h2>Product not found</h2>
        <Link to="/" className="product-not-found__link">Back to Catalog</Link>
      </div>
    );
  }

  const isInCart = cart.items.some(item => item.id === product.id);

  const handleAddToCart = () => {
    addToCart(product);
  };

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <FiStar
          key={i}
          className={`product__star ${i <= rating ? 'product__star--filled' : ''}`}
        />
      );
    }
    return stars;
  };

  return (
    <div className="product">
      <div className="product__container">
        <Link to="/" className="product__back">
          <FiArrowLeft size={20} />
          <span>Back to Catalog</span>
        </Link>
        
        <div className="product__layout">
          <div className="product__gallery">
            <ProductSlider images={product.images} />
          </div>
          
          <div className="product__info">
            <span className="product__category">{product.category}</span>
            <h1 className="product__title">{product.name}</h1>
            
            <div className="product__rating">
              <div className="product__stars">
                {renderStars(product.rating)}
              </div>
              <span className="product__rating-value">{product.rating} out of 5</span>
            </div>
            
            <div className="product__price">${product.price.toFixed(2)}</div>
            
            <p className="product__description">{product.description}</p>
            
            <button
              className={`product__add-btn ${isInCart ? 'product__add-btn--in-cart' : ''}`}
              onClick={handleAddToCart}
            >
              <FiShoppingCart size={20} />
              <span>{isInCart ? 'In Cart' : 'Add to Cart'}</span>
            </button>
            
            <div className="product__accordion">
              <button
                className="product__accordion-header"
                onClick={() => setIsDescriptionOpen(!isDescriptionOpen)}
              >
                <span>Extended Description</span>
                {isDescriptionOpen ? <FiChevronUp size={20} /> : <FiChevronDown size={20} />}
              </button>
              <div className={`product__accordion-content ${isDescriptionOpen ? 'product__accordion-content--open' : ''}`}>
                <p>{product.extendedDescription}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Product;
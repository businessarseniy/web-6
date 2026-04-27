// Product.js
import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { FiShoppingCart, FiStar, FiChevronDown, FiChevronUp, FiChevronLeft, FiChevronRight, FiTruck, FiShield, FiPackage } from 'react-icons/fi';
import productsData from '../../data/products.json';
import './Product.css';

const Product = () => {
  const { id } = useParams();
  const { addToCart, cart } = useCart();
  const [isSpecsOpen, setIsSpecsOpen] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [currentImage, setCurrentImage] = useState(0);
  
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
  
  // Get related products (same category, excluding current)
  const relatedProducts = productsData.products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  // If not enough related by category, fill with other products
  if (relatedProducts.length < 4) {
    const otherProducts = productsData.products
      .filter(p => p.id !== product.id && !relatedProducts.find(rp => rp.id === p.id))
      .slice(0, 4 - relatedProducts.length);
    relatedProducts.push(...otherProducts);
  }

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    setQuantity(1);
  };

  const handleQuantityChange = (value) => {
    const newValue = parseInt(value) || 1;
    if (newValue >= 1) {
      setQuantity(newValue);
    }
  };

  const renderStars = (rating, size = 20) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.5;
    
    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        stars.push(
          <FiStar
            key={i}
            size={size}
            className={`product__star product__star--filled`}
          />
        );
      } else if (i === fullStars + 1 && halfStar) {
        stars.push(
          <FiStar
            key={i}
            size={size}
            className="product__star product__star--half"
          />
        );
      } else {
        stars.push(
          <FiStar
            key={i}
            size={size}
            className="product__star"
          />
        );
      }
    }
    return stars;
  };

  const images = product.images || [product.image];
  const currentPhoto = images[currentImage];

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImage((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="product">
      <div className="product__container">
        {/* Breadcrumbs */}
        <nav className="product__breadcrumbs">
          <Link to="/" className="product__breadcrumbs-link">Products</Link>
          <span className="product__breadcrumbs-separator">/</span>
          <span className="product__breadcrumbs-current">{product.name}</span>
        </nav>
        
        <div className="product__layout">
          {/* Gallery */}
          <div className="product__gallery">
            <div className="product__gallery-main">
              <img 
                src={currentPhoto} 
                alt={`${product.name} - view ${currentImage + 1}`}
                className="product__gallery-image"
              />
              {images.length > 1 && (
                <>
                  <button 
                    className="product__gallery-nav product__gallery-nav--prev"
                    onClick={prevImage}
                  >
                    <FiChevronLeft size={20} />
                  </button>
                  <button 
                    className="product__gallery-nav product__gallery-nav--next"
                    onClick={nextImage}
                  >
                    <FiChevronRight size={20} />
                  </button>
                </>
              )}
            </div>
            
            {/* Thumbnails */}
            {images.length > 1 && (
              <div className="product__gallery-thumbnails">
                {images.slice(0, 3).map((img, index) => (
                  <button
                    key={index}
                    className={`product__gallery-thumb ${index === currentImage ? 'product__gallery-thumb--active' : ''}`}
                    onClick={() => setCurrentImage(index)}
                  >
                    <img 
                      src={img} 
                      alt={`${product.name} view ${index + 1}`}
                      className="product__gallery-thumb-image"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
          
          {/* Product Info */}
          <div className="product__info">
            <span className="product__category">{product.category}</span>
            <h1 className="product__title">{product.name}</h1>
            
            {/* Rating */}
            <div className="product__rating">
              <div className="product__stars">
                {renderStars(product.rating)}
              </div>
              <span className="product__rating-value">({product.rating})</span>
            </div>
            
            {/* Price */}
            <div className="product__price-wrapper">
              <span className="product__price">${product.price.toFixed(2)}</span>
              <span className="product__price-unit">/unit</span>
            </div>
            
            {/* Badges */}
            <div className="product__badges">
              <div className="product__badge">
                <FiPackage size={20} className="product__badge-icon" />
                <div>
                  <p className="product__badge-title">Quality Assured</p>
                  <p className="product__badge-text">Premium grade material</p>
                </div>
              </div>
              <div className="product__badge">
                <FiTruck size={20} className="product__badge-icon" />
                <div>
                  <p className="product__badge-title">Fast Delivery</p>
                  <p className="product__badge-text">2-5 business days</p>
                </div>
              </div>
              <div className="product__badge">
                <FiShield size={20} className="product__badge-icon" />
                <div>
                  <p className="product__badge-title">Warranty</p>
                  <p className="product__badge-text">30-day guarantee</p>
                </div>
              </div>
            </div>
            
            {/* Quantity */}
            <div className="product__quantity">
              <label className="product__quantity-label">Quantity</label>
              <div className="product__quantity-controls">
                <button 
                  className="product__quantity-btn"
                  onClick={() => handleQuantityChange(quantity - 1)}
                  disabled={quantity <= 1}
                >
                  −
                </button>
                <input
                  type="number"
                  min="1"
                  value={quantity}
                  onChange={(e) => handleQuantityChange(e.target.value)}
                  className="product__quantity-input"
                />
                <button 
                  className="product__quantity-btn"
                  onClick={() => handleQuantityChange(quantity + 1)}
                >
                  +
                </button>
              </div>
            </div>
            
            {/* Action Buttons */}
            <div className="product__actions">
              <button
                className={`product__add-btn ${isInCart ? 'product__add-btn--in-cart' : ''}`}
                onClick={handleAddToCart}
              >
                <FiShoppingCart size={20} />
                <span>{isInCart ? 'In Cart' : 'Add to Cart'}</span>
              </button>
              <button className="product__buy-btn">
                Buy Now
              </button>
            </div>
            
            {/* Description */}
            <div className="product__description">
              <h2 className="product__description-title">Description</h2>
              <p className="product__description-text">{product.description}</p>
            </div>
            
            {/* Technical Specifications Accordion */}
            <div className="product__accordion">
              <button
                className="product__accordion-header"
                onClick={() => setIsSpecsOpen(!isSpecsOpen)}
              >
                <span>Technical Specifications</span>
                {isSpecsOpen ? <FiChevronUp size={20} /> : <FiChevronDown size={20} />}
              </button>
              <div className={`product__accordion-content ${isSpecsOpen ? 'product__accordion-content--open' : ''}`}>
                <p className="product__accordion-text">
                  {product.extendedDescription || product.description}
                </p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="product__related">
            <h2 className="product__related-title">Related Products</h2>
            <div className="product__related-grid">
              {relatedProducts.map(relatedProduct => (
                <Link 
                  key={relatedProduct.id} 
                  to={`/product/${relatedProduct.id}`}
                  className="product__related-card"
                >
                  <div className="product__related-image">
                    <img 
                      src={relatedProduct.image || relatedProduct.images?.[0]} 
                      alt={relatedProduct.name}
                    />
                  </div>
                  <div className="product__related-info">
                    <h3 className="product__related-name">{relatedProduct.name}</h3>
                    <div className="product__related-rating">
                      {renderStars(relatedProduct.rating, 14).map((star, i) => 
                        React.cloneElement(star, { className: star.props.className.replace('product__star', 'product__related-star').replace('--filled', '--filled') })
                      )}
                      <span className="product__related-rating-text">({relatedProduct.rating})</span>
                    </div>
                    <div className="product__related-price">${relatedProduct.price.toFixed(2)}</div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Product;
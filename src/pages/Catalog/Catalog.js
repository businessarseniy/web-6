import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import ProductCard from '../../components/ProductCard/ProductCard';
import { FiFilter, FiX } from 'react-icons/fi';
import productsData from '../../data/products.json';
import './Catalog.css';

const Catalog = () => {
  const [sortBy, setSortBy] = useState('featured');
  const [priceRange, setPriceRange] = useState({ min: '', max: '' });
  const [ratingFilter, setRatingFilter] = useState(0);
  const [showFilters, setShowFilters] = useState(false);

  const filteredAndSortedProducts = useMemo(() => {
    let products = [...productsData.products];

    // Filter by price range
    if (priceRange.min !== '') {
      products = products.filter(p => p.price >= parseFloat(priceRange.min));
    }
    if (priceRange.max !== '') {
      products = products.filter(p => p.price <= parseFloat(priceRange.max));
    }

    // Filter by rating
    if (ratingFilter > 0) {
      products = products.filter(p => p.rating >= ratingFilter);
    }

    // Sort
    switch (sortBy) {
      case 'name-asc':
        products.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'name-desc':
        products.sort((a, b) => b.name.localeCompare(a.name));
        break;
      case 'price-asc':
        products.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        products.sort((a, b) => b.price - a.price);
        break;
      default:
        break;
    }

    return products;
  }, [sortBy, priceRange, ratingFilter]);

  const clearFilters = () => {
    setSortBy('featured');
    setPriceRange({ min: '', max: '' });
    setRatingFilter(0);
  };

  return (
    <div className="catalog">
      <div className="catalog__container">
        <div className="catalog__header">
          <div>
            <h1 className="catalog__title">Building Materials</h1>
            <p className="catalog__subtitle">
              Premium construction supplies for all your projects
            </p>
          </div>
        </div>
        <div className="catalog__header">
          <div className="catalog__header">
            <button
              className="catalog__filter-toggle"
              onClick={() => setShowFilters(!showFilters)}
            >
              {showFilters ? <FiX size={20} /> : <FiFilter size={20} />}
              <span>Filters</span>
            </button>
            <div className="catalog__count">
              Showing {filteredAndSortedProducts.length} products
            </div>
          </div>
          <div className="catalog__filter-group-sort">
            <label className="catalog__filter-label">Sort by</label>
            <select
              className="catalog__filter-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="featured">Featured</option>
              <option value="name-asc">Name: A to Z</option>
              <option value="name-desc">Name: Z to A</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {showFilters &&
          <div className={`catalog__filters`}>

            <div className="catalog__filter-group">
              <label className="catalog__filter-label">Price Range</label>
              <div className="catalog__price-inputs">
                <input
                  type="number"
                  placeholder="Min"
                  className="catalog__price-input"
                  value={priceRange.min}
                  onChange={(e) => setPriceRange({ ...priceRange, min: e.target.value })}
                />
                <span className="catalog__price-separator">to</span>
                <input
                  type="number"
                  placeholder="Max"
                  className="catalog__price-input"
                  value={priceRange.max}
                  onChange={(e) => setPriceRange({ ...priceRange, max: e.target.value })}
                />
              </div>
            </div>

            <div className="catalog__filter-group">
              <label className="catalog__filter-label">Minimum Rating</label>
              <div className="catalog__rating-filters">
                {[5, 4, 3, 2, 1].map(rating => (
                  <button
                    key={rating}
                    className={`catalog__rating-btn ${ratingFilter === rating ? 'catalog__rating-btn--active' : ''}`}
                    onClick={() => setRatingFilter(ratingFilter === rating ? 0 : rating)}
                  >
                    {rating}
                  </button>
                ))}
              </div>
            </div>

          <button className="catalog__clear-btn" onClick={clearFilters}>
            Clear Filters
          </button>
        </div>}

        <div className="catalog__grid">
          {filteredAndSortedProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {filteredAndSortedProducts.length === 0 && (
          <div className="catalog__empty">
            <p>No products found matching your criteria.</p>
            <button className="catalog__clear-btn" onClick={clearFilters}>
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Catalog;
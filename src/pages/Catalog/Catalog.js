import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../../components/ProductCard/ProductCard';
import { getProducts, mapProduct } from '../../api/client';
import { FiSliders } from 'react-icons/fi';
import './Catalog.css';

const LIMIT = 12;

// значения селекта фронта -> query-параметры API
const SORT_MAP = {
  'name-asc': { sort_by: 'title', order: 'asc' },
  'name-desc': { sort_by: 'title', order: 'desc' },
  'price-asc': { sort_by: 'price', order: 'asc' },
  'price-desc': { sort_by: 'price', order: 'desc' },
};

const Catalog = () => {
  // Все фильтры, сортировка и страница живут в URL — переживают F5 и шарятся ссылкой
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get('search') || '';
  const sortBy = searchParams.get('sort') || 'name-asc';
  const priceRange = {
    min: searchParams.get('min_price') || '',
    max: searchParams.get('max_price') || '',
  };
  const ratingFilter = parseInt(searchParams.get('min_rating') || '0', 10) || 0;
  const page = Math.max(1, parseInt(searchParams.get('page') || '1', 10) || 1);

  const [showFilters, setShowFilters] = useState(false);

  const [data, setData] = useState({ items: [], meta: null });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const updateParams = (fn) => {
    const next = new URLSearchParams(searchParams);
    fn(next);
    setSearchParams(next, { replace: true });
  };

  const setSortBy = (value) =>
    updateParams((n) => { n.set('sort', value); n.delete('page'); });

  const setPrice = (which, value) =>
    updateParams((n) => {
      value ? n.set(which, value) : n.delete(which);
      n.delete('page');
    });

  const setRatingFilter = (rating) =>
    updateParams((n) => {
      rating ? n.set('min_rating', rating) : n.delete('min_rating');
      n.delete('page');
    });

  const setPage = (p) => updateParams((n) => n.set('page', p));

  useEffect(() => {
    setLoading(true);
    getProducts({
      page,
      limit: LIMIT,
      search,
      min_price: priceRange.min,
      max_price: priceRange.max,
      min_rating: ratingFilter,
      ...SORT_MAP[sortBy],
    })
      .then((d) => setData({ items: d.items.map(mapProduct), meta: d.meta }))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  const products = data.items;
  const meta = data.meta;

  const clearFilters = () => setSearchParams({}, { replace: true });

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

        <div className="catalog__toolbar">
          <div className="catalog__toolbar-left">
            <button
              className="catalog__filter-toggle"
              onClick={() => setShowFilters(!showFilters)}
            >
              <FiSliders size={18} />
              <span>Show Filters</span>
            </button>
            <span className="catalog__count">
              {meta
                ? `Showing ${products.length} of ${meta.total_items} products`
                : 'Loading...'}
            </span>
          </div>

          <div className="catalog__sort">
            <label className="catalog__sort-label">Sort by:</label>
            <select
              className="catalog__sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="name-asc">Name (A-Z)</option>
              <option value="name-desc">Name (Z-A)</option>
              <option value="price-asc">Price (Low to High)</option>
              <option value="price-desc">Price (High to Low)</option>
            </select>
          </div>
        </div>

        <div className={`catalog__filters ${showFilters ? 'catalog__filters--open' : ''}`}>
          <div className="catalog__filter-group">
            <label className="catalog__filter-label">Price Range</label>
            <div className="catalog__price-inputs">
              <input
                type="number"
                placeholder="Min"
                className="catalog__price-input"
                value={priceRange.min}
                onChange={(e) => setPrice('min_price', e.target.value)}
              />
              <span className="catalog__price-separator">to</span>
              <input
                type="number"
                placeholder="Max"
                className="catalog__price-input"
                value={priceRange.max}
                onChange={(e) => setPrice('max_price', e.target.value)}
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

          <div className="catalog__filter-actions">
            <button className="catalog__clear-btn" onClick={clearFilters}>
              Clear Filters
            </button>
          </div>
        </div>

        {error && <p className="catalog__empty">API error: {error}</p>}

        <div className="catalog__grid">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {!loading && products.length === 0 && !error && (
          <div className="catalog__empty">
            <p>No products found matching your criteria.</p>
            <button className="catalog__clear-btn" onClick={clearFilters}>
              Clear Filters
            </button>
          </div>
        )}

        {meta && meta.total_pages > 1 && (
          <div className="catalog__pagination" style={{ display: 'flex', gap: 12, justifyContent: 'center', margin: '24px 0' }}>
            <button
              className="catalog__clear-btn"
              disabled={page <= 1}
              onClick={() => setPage(page - 1)}
            >
              Prev
            </button>
            <span>Page {meta.current_page} of {meta.total_pages}</span>
            <button
              className="catalog__clear-btn"
              disabled={page >= meta.total_pages}
              onClick={() => setPage(page + 1)}
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Catalog;

import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { FiSearch } from 'react-icons/fi';
import './SearchBar.css';

const SearchBar = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const onChange = (e) => {
    const value = e.target.value;
    const next = new URLSearchParams(searchParams);
    if (value) {
      next.set('search', value);
    } else {
      next.delete('search');
    }
    setSearchParams(next, { replace: true });
  };

  return (
    <div className="search-bar">
      <div className="search-bar__input-wrapper">
        <FiSearch className="search-bar__icon" size={20} />
        <input
          type="text"
          placeholder="Search products..."
          className="search-bar__input"
          value={searchParams.get('search') || ''}
          onChange={onChange}
        />
      </div>
    </div>
  );
};

export default SearchBar;

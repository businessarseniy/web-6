import React from 'react';
import { FiSearch } from 'react-icons/fi';
import './SearchBar.css';

const SearchBar = () => {
  return (
    <div className="search-bar">
      <div className="search-bar__input-wrapper">
        <FiSearch className="search-bar__icon" size={20} />
        <input
          type="text"
          placeholder="Search products..."
          className="search-bar__input"
          readOnly
        />
      </div>
    </div>
  );
};

export default SearchBar;
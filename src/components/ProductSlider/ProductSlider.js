import React, { useState } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import './ProductSlider.css';

const ProductSlider = ({ images }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? images.length - 1 : prevIndex - 1
    );
  };

  const goToNext = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === images.length - 1 ? 0 : prevIndex + 1
    );
  };

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  return (
    <div className="slider">
      <div className="slider__main">
        <img
          src={images[currentIndex]}
          alt={`Product image ${currentIndex + 1}`}
          className="slider__image"
        />
        
        <button className="slider__btn slider__btn--prev" onClick={goToPrevious}>
          <FiChevronLeft size={24} />
        </button>
        <button className="slider__btn slider__btn--next" onClick={goToNext}>
          <FiChevronRight size={24} />
        </button>
      </div>
      
      <div className="slider__thumbnails">
        {images.map((image, index) => (
          <button
            key={index}
            className={`slider__thumbnail ${index === currentIndex ? 'slider__thumbnail--active' : ''}`}
            onClick={() => goToSlide(index)}
          >
            <img src={image} alt={`Thumbnail ${index + 1}`} />
          </button>
        ))}
      </div>
    </div>
  );
};

export default ProductSlider;
import React, { useState, useEffect } from 'react';
import './PriceFilter.css';

export function PriceFilter({ onPriceChange }) {
  const [min, setMin] = useState(50);
  const [max, setMax] = useState(150);

  useEffect(() => {
    onPriceChange({ min, max });
  }, [min, max, onPriceChange]);

  return (
    <div className="price-filter">
      <h3>Price Range: ${min} - ${max}</h3>
      <div className="slider-container">
        <label>Min: ${min}</label>
        <input
          type="range"
          min="0"
          max="200"
          value={min}
          onChange={(e) => setMin(Number(e.target.value))}
        />
      </div>
      <div className="slider-container">
        <label>Max: ${max}</label>
        <input
          type="range"
          min="0"
          max="200"
          value={max}
          onChange={(e) => setMax(Number(e.target.value))}
        />
      </div>
    </div>
  );
}
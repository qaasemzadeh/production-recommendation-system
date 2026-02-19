import React from 'react';
import './ProductCard.css';

export function ProductCard({ product, onSelectProduct, onAddToCart }) {
  return (
    <div 
      className="product-card" 
      onClick={() => onSelectProduct && onSelectProduct(product)}
    >
      <img src={product.image} alt={product.title} />
      <h3>
        {product.title.length > 50 ? product.title.substring(0, 50) + '...' : product.title}
      </h3>
      <p>${product.price}</p>
      <p className="category">{product.category}</p>
      <button 
        onClick={(e) => {
          e.stopPropagation();
          onAddToCart(product);
        }}
      >
        Add to Cart
      </button>
    </div>
  );
}
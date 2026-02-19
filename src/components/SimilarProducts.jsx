import React from 'react';
import { ProductCard } from './ProductCard';
import './SimilarProducts.css';



export function SimilarProducts({ products, onSelectProduct, onAddToCart  }) {
  if (!products || products.length === 0) return null;

  return (
    <div className="similar-products">
      <h3>Similar Products</h3>
      <div className="similar-grid">
        {products.slice(0, 4).map(product => (
        //   <div 
        //     key={product.id} 
        //     className="similar-card"
        //     onClick={() => onSelectProduct(product)}
        //   >
        //     <img src={product.image} alt={product.title} />
        //     <p className="similar-title">{product.title.substring(0, 30)}...</p>
        //     <p className="similar-price">${product.price}</p>


        //   </div>
        <ProductCard key={product.id} product={product} onSelectProduct={onSelectProduct} onAddToCart={onAddToCart} />
        ))}
      </div>
    </div>
  );
}
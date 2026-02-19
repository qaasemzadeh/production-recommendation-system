import React, { Component } from 'react'
import { ProductCard } from './ProductCard'

import './SelectedProductDetailes.css'

export function SelectedProductDetailes ({ selectedProduct, onAddToCart }) {
    return (
      <div className='selected-product-detailes'>

        {/* <ProductCard product={selectedProduct} onAddToCart={handleAddToCart} /> */}
        <div className='selected-product-header'>
            <h1>
            {selectedProduct.title}
            </h1>
            <span> # {selectedProduct.category} </span>
            </div>
        
            <div className='selected-product-body'>
                <img src={selectedProduct.image} />

                <section>
                    <p>{ selectedProduct.description }</p>
                    <h5>${selectedProduct.price}</h5>

                <button
                     onClick={(e) => {
                        e.stopPropagation();
                        onAddToCart(selectedProduct);
                    }} >
                    Add To Cart
                </button>
                </section>
                
            </div>
              
              </div>
    )
  
}

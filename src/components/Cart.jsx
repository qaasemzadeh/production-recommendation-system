import React from 'react';
import './Cart.css';

export function Cart({ cartItems, onRemoveFromCart }) {
  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="cart">
      <h2>Shopping Cart ({cartItems.length})</h2>
      {cartItems.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        <>
          <ul className="cart-items">
            {cartItems.map((item, index) => (
              <li key={index} className="cart-item">
                <span>
                  {item.title.substring(0, 30)}... - ${item.price}
                </span>
                <button onClick={() => onRemoveFromCart(index)}>
                  Remove
                </button>
              </li>
            ))}
          </ul>
          <h3 className="cart-total">Total: ${total.toFixed(2)}</h3>
        </>
      )}
    </div>
  );
}
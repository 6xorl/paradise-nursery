import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { removeItem, updateQuantity } from './CartSlice';

function CartItem({ onContinueShopping }) {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);

  const itemTotal = (i) => i.cost * i.quantity;
  const totalAmount = items.reduce((sum, i) => sum + itemTotal(i), 0);
  const totalCount = items.reduce((sum, i) => sum + i.quantity, 0);

  const decrease = (i) => {
    if (i.quantity > 1) dispatch(updateQuantity({ name: i.name, quantity: i.quantity - 1 }));
    else dispatch(removeItem(i.name));
  };

  return (
    <div className="cart-container">
      <div className="navbar">
        <div>
          <a onClick={() => window.location.reload()}>Home</a>
          <a onClick={onContinueShopping}>Plants</a>
          <a>Cart</a>
        </div>
        <div className="cart-icon">🛒<span className="cart-count">{totalCount}</span></div>
      </div>

      <h2>Total Cart Amount: ${totalAmount}</h2>

      {items.map((item) => (
        <div className="cart-item" key={item.name}>
          <img src={item.image} alt={item.name} />
          <div>
            <h3>{item.name}</h3>
            <p>Unit price: ${item.cost}</p>
            <div>
              <button onClick={() => decrease(item)}>-</button>
              <span>{item.quantity}</span>
              <button onClick={() => dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }))}>+</button>
            </div>
            <p>Total: ${itemTotal(item)}</p>
            <button onClick={() => dispatch(removeItem(item.name))}>Delete</button>
          </div>
        </div>
      ))}

      <div className="cart-actions">
        <button onClick={onContinueShopping}>Continue Shopping</button>
        <button onClick={() => alert('Coming Soon')}>Checkout</button>
      </div>
    </div>
  );
}
export default CartItem;

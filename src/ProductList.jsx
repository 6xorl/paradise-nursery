import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';
import CartItem from './CartItem';

const img = (seed) => `https://picsum.photos/seed/${seed}/300/300`;

const plantsArray = [
  { category: 'Air Purifying Plants', plants: [
    { name: 'Snake Plant', image: img('snake'), cost: 15 },
    { name: 'Spider Plant', image: img('spider'), cost: 12 },
    { name: 'Peace Lily', image: img('peace'), cost: 18 },
    { name: 'Boston Fern', image: img('boston'), cost: 14 },
    { name: 'Rubber Plant', image: img('rubber'), cost: 17 },
    { name: 'Aloe Vera', image: img('aloe'), cost: 10 },
  ]},
  { category: 'Aromatic Plants', plants: [
    { name: 'Lavender', image: img('lavender'), cost: 20 },
    { name: 'Jasmine', image: img('jasmine'), cost: 18 },
    { name: 'Rosemary', image: img('rosemary'), cost: 15 },
    { name: 'Mint', image: img('mint'), cost: 8 },
    { name: 'Lemon Balm', image: img('lemonbalm'), cost: 12 },
    { name: 'Basil', image: img('basil'), cost: 9 },
  ]},
  { category: 'Succulents', plants: [
    { name: 'Jade Plant', image: img('jade'), cost: 13 },
    { name: 'Echeveria', image: img('echeveria'), cost: 11 },
    { name: 'Haworthia', image: img('haworthia'), cost: 12 },
    { name: 'Burro\'s Tail', image: img('burro'), cost: 16 },
    { name: 'Zebra Cactus', image: img('zebra'), cost: 14 },
    { name: 'String of Pearls', image: img('pearls'), cost: 19 },
  ]},
];

function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const [showCart, setShowCart] = useState(false);

  const totalCount = cartItems.reduce((sum, i) => sum + i.quantity, 0);
  const isAdded = (name) => cartItems.some((i) => i.name === name);

  const Navbar = () => (
    <div className="navbar">
      <div>
        <a onClick={() => window.location.reload()}>Home</a>
        <a onClick={() => setShowCart(false)}>Plants</a>
        <a onClick={() => setShowCart(true)}>Cart</a>
      </div>
      <div className="cart-icon" onClick={() => setShowCart(true)} style={{ cursor: 'pointer' }}>
        🛒<span className="cart-count">{totalCount}</span>
      </div>
    </div>
  );

  return (
    <div>
      <Navbar />
      {showCart ? (
        <CartItem onContinueShopping={() => setShowCart(false)} />
      ) : (
        plantsArray.map((cat) => (
          <div className="category" key={cat.category}>
            <h2>{cat.category}</h2>
            <div className="product-grid">
              {cat.plants.map((plant) => (
                <div className="product-card" key={plant.name}>
                  <img src={plant.image} alt={plant.name} />
                  <h4>{plant.name}</h4>
                  <p>${plant.cost}</p>
                  <button disabled={isAdded(plant.name)} onClick={() => dispatch(addItem(plant))}>
                    {isAdded(plant.name) ? 'Added' : 'Add to Cart'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))
      )}
    </div>
  );
}
export default ProductList;

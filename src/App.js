import React, { useState } from 'react';
import HomePage from './pages/HomePage';
import CartPage from './pages/CartPage';
import SuccessPage from './pages/SuccessPage';
import './App.css';

function App() {
  const [page, setPage] = useState('home');
  const [cart, setCart] = useState([]);
  const [orderDetails, setOrderDetails] = useState(null);

  const addToCart = (product) => {
    setCart(prev => {
      const exists = prev.find(i => i.id === product.id);
      if (exists) {
        return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(i => i.id !== id));
  };

  const updateQty = (id, qty) => {
    if (qty < 1) return;
    setCart(prev => prev.map(i => i.id === id ? { ...i, qty } : i));
  };

  const onPaymentSuccess = (details) => {
    setOrderDetails(details);
    setCart([]);
    setPage('success');
  };

  return (
    <div className="app">
      {page === 'home' && (
        <HomePage
          cart={cart}
          addToCart={addToCart}
          goToCart={() => setPage('cart')}
        />
      )}
      {page === 'cart' && (
        <CartPage
          cart={cart}
          removeFromCart={removeFromCart}
          updateQty={updateQty}
          goHome={() => setPage('home')}
          onPaymentSuccess={onPaymentSuccess}
        />
      )}
      {page === 'success' && (
        <SuccessPage
          orderDetails={orderDetails}
          goHome={() => setPage('home')}
        />
      )}
    </div>
  );
}

export default App;

import React, { useState } from 'react';
import './CartPage.css';

export default function CartPage({ cart, removeFromCart, updateQty, goHome, onPaymentSuccess }) {
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '' });

  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  const handleChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const loadRazorpay = () => {
    return new Promise((resolve) => {
      if (window.Razorpay) { resolve(true); return; }
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const handlePayment = async () => {
    if (!form.name || !form.email || !form.phone) {
      alert('Please fill all fields');
      return;
    }
    if (cart.length === 0) {
      alert('Cart is empty');
      return;
    }

    setLoading(true);
    const ok = await loadRazorpay();
    if (!ok) {
      alert('Failed to load Razorpay. Check internet.');
      setLoading(false);
      return;
    }

    // ⚠️ Replace with your actual Razorpay Key ID from dashboard.razorpay.com
    const RAZORPAY_KEY_ID = 'rzp_test_SdMfMurV5n3HFU';

    const options = {
      key: RAZORPAY_KEY_ID,
      amount: total * 100, // Razorpay uses paise (1 INR = 100 paise)
      currency: 'INR',
      name: 'SoundStore',
      description: cart.map(i => i.name).join(', '),
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=60&q=80',
      handler: function (response) {
        // This runs AFTER payment success
        onPaymentSuccess({
          paymentId: response.razorpay_payment_id,
          amount: total,
          items: cart,
          customer: form,
        });
      },
      prefill: {
        name: form.name,
        email: form.email,
        contact: form.phone,
      },
      theme: { color: '#a78bfa' },
      modal: {
        ondismiss: () => setLoading(false),
      },
    };

    const rzp = new window.Razorpay(options);
    rzp.on('payment.failed', function (response) {
      alert('Payment failed: ' + response.error.description);
      setLoading(false);
    });
    rzp.open();
    setLoading(false);
  };

  if (cart.length === 0) {
    return (
      <div className="cart-empty">
        <div className="empty-box">
          <div className="empty-icon">🛒</div>
          <h2>Your cart is empty</h2>
          <p>Go back and add some products</p>
          <button className="btn-back" onClick={goHome}>← Back to Shop</button>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="cart-header">
        <button className="btn-back" onClick={goHome}>← Back to Shop</button>
        <h1>Your Cart</h1>
      </div>

      <div className="cart-layout">
        {/* Cart Items */}
        <div className="cart-items">
          {cart.map(item => (
            <div key={item.id} className="cart-item">
              <img src={item.image} alt={item.name} className="item-img" />
              <div className="item-details">
                <h3>{item.name}</h3>
                <p className="item-price">₹{item.price.toLocaleString()}</p>
              </div>
              <div className="qty-control">
                <button onClick={() => updateQty(item.id, item.qty - 1)}>−</button>
                <span>{item.qty}</span>
                <button onClick={() => updateQty(item.id, item.qty + 1)}>+</button>
              </div>
              <div className="item-total">₹{(item.price * item.qty).toLocaleString()}</div>
              <button className="remove-btn" onClick={() => removeFromCart(item.id)}>✕</button>
            </div>
          ))}
        </div>

        {/* Order Summary + Payment Form */}
        <div className="order-summary">
          <h2>Order Summary</h2>
          {cart.map(i => (
            <div key={i.id} className="summary-row">
              <span>{i.name} × {i.qty}</span>
              <span>₹{(i.price * i.qty).toLocaleString()}</span>
            </div>
          ))}
          <div className="summary-divider" />
          <div className="summary-row total-row">
            <span>Total</span>
            <span>₹{total.toLocaleString()}</span>
          </div>

          <div className="customer-form">
            <h3>Your Details</h3>
            <input
              type="text" name="name" placeholder="Full Name"
              value={form.name} onChange={handleChange}
            />
            <input
              type="email" name="email" placeholder="Email Address"
              value={form.email} onChange={handleChange}
            />
            <input
              type="tel" name="phone" placeholder="Phone Number (10 digits)"
              value={form.phone} onChange={handleChange}
            />
          </div>

          <button
            className="pay-btn"
            onClick={handlePayment}
            disabled={loading}
          >
            {loading ? '⏳ Loading...' : `🔒 Pay ₹${total.toLocaleString()}`}
          </button>
          <p className="secure-note">🔒 100% Secure · Powered by Razorpay</p>
        </div>
      </div>
    </div>
  );
}

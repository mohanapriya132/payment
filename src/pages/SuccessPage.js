import React from 'react';
import './SuccessPage.css';

export default function SuccessPage({ orderDetails, goHome }) {
  if (!orderDetails) return null;

  return (
    <div className="success-page">
      <div className="success-card">
        <div className="check-circle">✓</div>
        <h1>Payment Successful!</h1>
        <p className="sub">Thank you, {orderDetails.customer.name}! Your order is confirmed.</p>

        <div className="order-details">
          <div className="detail-row">
            <span>Payment ID</span>
            <span className="mono">{orderDetails.paymentId}</span>
          </div>
          <div className="detail-row">
            <span>Amount Paid</span>
            <span>₹{orderDetails.amount.toLocaleString()}</span>
          </div>
          <div className="detail-row">
            <span>Email</span>
            <span>{orderDetails.customer.email}</span>
          </div>
          {orderDetails.items.map(item => (
            <div key={item.id} className="detail-row">
              <span>{item.name} × {item.qty}</span>
              <span>₹{(item.price * item.qty).toLocaleString()}</span>
            </div>
          ))}
        </div>

        <button className="home-btn" onClick={goHome}>🏠 Back to Shop</button>
      </div>
    </div>
  );
}

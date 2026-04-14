import React from 'react';
import './HomePage.css';

const product = {
  id: 1,
  name: 'Premium Wireless Headphones',
  description: 'Immersive sound, 40hr battery, Active Noise Cancellation. Experience music the way it was meant to be heard.',
  price: 2999,
  originalPrice: 5999,
  image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80',
  rating: 4.8,
  reviews: 2341,
  badge: '50% OFF',
};

export default function HomePage({ cart, addToCart, goToCart }) {
  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0);
  const inCart = cart.find(i => i.id === product.id);

  return (
    <div className="home">
      {/* Navbar */}
      <nav className="navbar">
        <div className="nav-brand">🎵 SoundStore</div>
        <button className="cart-btn" onClick={goToCart}>
          🛒 Cart {cartCount > 0 && <span className="badge">{cartCount}</span>}
        </button>
      </nav>

      {/* Hero / Product Section */}
      <div className="hero">
        <div className="product-card">
          <div className="product-image-wrap">
            <span className="offer-badge">{product.badge}</span>
            <img src={product.image} alt={product.name} className="product-img" />
          </div>
          <div className="product-info">
            <h1 className="product-name">{product.name}</h1>
            <div className="rating-row">
              <span className="stars">{'★'.repeat(5)}</span>
              <span className="rating-num">{product.rating}</span>
              <span className="reviews">({product.reviews.toLocaleString()} reviews)</span>
            </div>
            <p className="product-desc">{product.description}</p>

            <div className="features">
              {['40hr Battery', 'ANC', 'Hi-Fi Sound', 'Foldable'].map(f => (
                <span key={f} className="feature-chip">{f}</span>
              ))}
            </div>

            <div className="price-row">
              <span className="price">₹{product.price.toLocaleString()}</span>
              <span className="original-price">₹{product.originalPrice.toLocaleString()}</span>
              <span className="saving">You save ₹{(product.originalPrice - product.price).toLocaleString()}</span>
            </div>

            <div className="action-btns">
              <button
                className={`btn btn-cart ${inCart ? 'in-cart' : ''}`}
                onClick={() => addToCart(product)}
              >
                {inCart ? `✓ Added (${inCart.qty})` : '🛒 Add to Cart'}
              </button>
              <button
                className="btn btn-buy"
                onClick={() => { addToCart(product); goToCart(); }}
              >
                ⚡ Buy Now
              </button>
            </div>

            <div className="trust-row">
              <span>🚚 Free Delivery</span>
              <span>🔄 7-Day Return</span>
              <span>🔒 Secure Payment</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

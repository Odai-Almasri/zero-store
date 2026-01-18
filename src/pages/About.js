import React from 'react';
import { Link } from 'react-router-dom';

const About = () => {
  return (
    <>
      <section className="about-hero">
        <div className="container">
          <h2>About Me</h2>
          <p className="hero-subtitle">Welcome to Zero Store</p>
        </div>
      </section>

      <section className="about-content">
        <div className="container">
          <div className="about-section">
            <div className="about-card">
              <div className="about-icon">👨‍💼</div>
              <h3>Who I Am</h3>
              <p>
                Welcome to Zero Store! I'm the founder and creator of this
                online shopping platform. I'm passionate about providing
                high-quality products at great prices to customers around the
                world.
              </p>
              <p>
                With years of experience in e-commerce and customer service, I've
                built Zero Store with a focus on quality, affordability, and
                exceptional customer experience.
              </p>
            </div>

            <div className="about-card">
              <div className="about-icon">🎯</div>
              <h3>My Mission</h3>
              <p>
                At Zero Store, our mission is simple: to make quality products
                accessible to everyone. We believe that everyone deserves access
                to great products without breaking the bank.
              </p>
              <p>
                We carefully curate our product selection to ensure that every
                item meets our high standards for quality and value.
              </p>
            </div>

            <div className="about-card">
              <div className="about-icon">💼</div>
              <h3>What We Offer</h3>
              <p>Zero Store offers a wide range of products across multiple categories:</p>
              <ul className="feature-list">
                <li>📱 Electronics - Latest gadgets and tech accessories</li>
                <li>👔 Clothing - Fashion for every style and occasion</li>
                <li>📚 Books - Educational and entertainment reading</li>
                <li>🎁 Accessories - Perfect complements to your lifestyle</li>
              </ul>
            </div>

            <div className="about-card">
              <div className="about-icon">⭐</div>
              <h3>Why Choose Zero Store</h3>
              <div className="features-grid">
                <div className="feature-item">
                  <strong>Quality Products</strong>
                  <p>We source only the best products from trusted suppliers</p>
                </div>
                <div className="feature-item">
                  <strong>Competitive Prices</strong>
                  <p>Great value without compromising on quality</p>
                </div>
                <div className="feature-item">
                  <strong>Easy Shopping</strong>
                  <p>Simple and intuitive shopping experience</p>
                </div>
                <div className="feature-item">
                  <strong>Customer Focus</strong>
                  <p>Your satisfaction is our top priority</p>
                </div>
              </div>
            </div>

            <div className="about-card">
              <div className="about-icon">📞</div>
              <h3>Get in Touch</h3>
              <p>
                Have questions or feedback? I'd love to hear from you!
              </p>
              <p>
                Feel free to reach out through our contact section or browse our
                products to see what we have to offer.
              </p>
              <Link to="/" className="cta-button" style={{ display: 'inline-block', marginTop: '1rem' }}>
                Shop Now
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;

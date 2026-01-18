import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';

const Home = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [filteredProducts, setFilteredProducts] = useState(products);

  useEffect(() => {
    if (selectedCategory === 'all') {
      setFilteredProducts(products);
    } else {
      setFilteredProducts(
        products.filter((p) => p.category === selectedCategory)
      );
    }
  }, [selectedCategory]);

  const categories = ['all', 'electronics', 'clothing', 'books', 'accessories'];

  // Scroll to products section if hash is present
  useEffect(() => {
    if (window.location.hash === '#products') {
      const productsSection = document.getElementById('products');
      if (productsSection) {
        productsSection.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, []);

  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <h2>Welcome to Zero Store</h2>
          <p>Discover amazing products at great prices</p>
          <Link to="/#products" className="cta-button">
            Shop Now
          </Link>
        </div>
      </section>

      <section id="products" className="products-section">
        <div className="container">
          <h2 className="section-title">Our Products</h2>
          <div className="filter-bar">
            {categories.map((category) => (
              <button
                key={category}
                className={`filter-btn ${
                  selectedCategory === category ? 'active' : ''
                }`}
                onClick={() => setSelectedCategory(category)}
              >
                {category === 'all'
                  ? 'All Products'
                  : category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            ))}
          </div>
          <div className="products-grid">
            {filteredProducts.length === 0 ? (
              <p
                style={{
                  gridColumn: '1/-1',
                  textAlign: 'center',
                  padding: '2rem',
                  color: '#999',
                }}
              >
                No products found in this category.
              </p>
            ) : (
              filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))
            )}
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;

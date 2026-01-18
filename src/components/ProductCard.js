import React, { useState } from 'react';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const [buttonText, setButtonText] = useState('Add to Cart');
  const [buttonStyle, setButtonStyle] = useState({});

  const handleAddToCart = () => {
    addToCart(product);
    setButtonText('Added! ✓');
    setButtonStyle({ background: 'var(--secondary-color)' });

    setTimeout(() => {
      setButtonText('Add to Cart');
      setButtonStyle({});
    }, 1000);
  };

  return (
    <div className="product-card">
      <div className="product-image">{product.emoji}</div>
      <div className="product-info">
        <div className="product-category">{product.category}</div>
        <h3 className="product-name">{product.name}</h3>
        <p className="product-description">{product.description}</p>
        <div className="product-footer">
          <span className="product-price">${product.price.toFixed(2)}</span>
          <button
            className="add-to-cart-btn"
            onClick={handleAddToCart}
            style={buttonStyle}
          >
            {buttonText}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;

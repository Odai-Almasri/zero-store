// Products Data
const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        category: "electronics",
        price: 99.99,
        description: "Premium wireless headphones with noise cancellation",
        emoji: "🎧"
    },
    {
        id: 2,
        name: "Smart Watch",
        category: "electronics",
        price: 249.99,
        description: "Feature-rich smartwatch with health tracking",
        emoji: "⌚"
    },
    {
        id: 3,
        name: "Laptop Stand",
        category: "electronics",
        price: 49.99,
        description: "Ergonomic aluminum laptop stand for better posture",
        emoji: "💻"
    },
    {
        id: 4,
        name: "Classic T-Shirt",
        category: "clothing",
        price: 24.99,
        description: "Comfortable cotton t-shirt in various colors",
        emoji: "👕"
    },
    {
        id: 5,
        name: "Denim Jeans",
        category: "clothing",
        price: 79.99,
        description: "Premium quality denim jeans with perfect fit",
        emoji: "👖"
    },
    {
        id: 6,
        name: "Running Shoes",
        category: "clothing",
        price: 129.99,
        description: "Lightweight running shoes for active lifestyle",
        emoji: "👟"
    },
    {
        id: 7,
        name: "Programming Book",
        category: "books",
        price: 39.99,
        description: "Complete guide to modern web development",
        emoji: "📚"
    },
    {
        id: 8,
        name: "Design Patterns",
        category: "books",
        price: 34.99,
        description: "Learn design patterns for software development",
        emoji: "📖"
    },
    {
        id: 9,
        name: "JavaScript Guide",
        category: "books",
        price: 29.99,
        description: "Comprehensive JavaScript reference book",
        emoji: "📘"
    },
    {
        id: 10,
        name: "Leather Wallet",
        category: "accessories",
        price: 59.99,
        description: "Genuine leather wallet with RFID protection",
        emoji: "👛"
    },
    {
        id: 11,
        name: "Sunglasses",
        category: "accessories",
        price: 89.99,
        description: "Stylish polarized sunglasses with UV protection",
        emoji: "🕶️"
    },
    {
        id: 12,
        name: "Backpack",
        category: "accessories",
        price: 79.99,
        description: "Durable backpack perfect for work and travel",
        emoji: "🎒"
    }
];

// Shopping Cart
let cart = [];

// DOM Elements
const productsGrid = document.getElementById('productsGrid');
const cartModal = document.getElementById('cartModal');
const cartBtn = document.getElementById('cartBtn');
const cartCount = document.getElementById('cartCount');
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
const closeModal = document.querySelector('.close');
const checkoutBtn = document.getElementById('checkoutBtn');
const filterBtns = document.querySelectorAll('.filter-btn');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    displayProducts(products);
    loadCartFromStorage();
    updateCartUI();
});

// Display Products
function displayProducts(productsToShow) {
    productsGrid.innerHTML = '';
    
    if (productsToShow.length === 0) {
        productsGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 2rem; color: #999;">No products found in this category.</p>';
        return;
    }
    
    productsToShow.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
}

// Create Product Card
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
        <div class="product-image">${product.emoji}</div>
        <div class="product-info">
            <div class="product-category">${product.category}</div>
            <h3 class="product-name">${product.name}</h3>
            <p class="product-description">${product.description}</p>
            <div class="product-footer">
                <span class="product-price">$${product.price.toFixed(2)}</span>
                <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                    Add to Cart
                </button>
            </div>
        </div>
    `;
    return card;
}

// Add to Cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    updateCartUI();
    saveCartToStorage();
    
    // Show feedback
    const addBtn = event.target;
    const originalText = addBtn.textContent;
    addBtn.textContent = 'Added! ✓';
    addBtn.style.background = 'var(--secondary-color)';
    
    setTimeout(() => {
        addBtn.textContent = originalText;
        addBtn.style.background = '';
    }, 1000);
}

// Remove from Cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
    saveCartToStorage();
}

// Update Quantity
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;
    
    item.quantity += change;
    
    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else {
        updateCartUI();
        saveCartToStorage();
    }
}

// Update Cart UI
function updateCartUI() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = totalPrice.toFixed(2);
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
        checkoutBtn.disabled = true;
        checkoutBtn.style.opacity = '0.5';
        checkoutBtn.style.cursor = 'not-allowed';
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.emoji} ${item.name}</div>
                    <div class="cart-item-price">$${item.price.toFixed(2)} each</div>
                </div>
                <div class="cart-item-quantity">
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span class="quantity-value">${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                </div>
                <button class="remove-item-btn" onclick="removeFromCart(${item.id})">Remove</button>
            </div>
        `).join('');
        checkoutBtn.disabled = false;
        checkoutBtn.style.opacity = '1';
        checkoutBtn.style.cursor = 'pointer';
    }
}

// Filter Products
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Update active state
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        // Filter products
        const category = btn.dataset.category;
        const filteredProducts = category === 'all' 
            ? products 
            : products.filter(p => p.category === category);
        
        displayProducts(filteredProducts);
    });
});

// Modal Controls
cartBtn.addEventListener('click', () => {
    cartModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
});

closeModal.addEventListener('click', () => {
    cartModal.style.display = 'none';
    document.body.style.overflow = 'auto';
});

window.addEventListener('click', (event) => {
    if (event.target === cartModal) {
        cartModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

// Checkout
checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) return;
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const message = `Thank you for your purchase!\n\nTotal: $${total.toFixed(2)}\nItems: ${cart.reduce((sum, item) => sum + item.quantity, 0)}\n\nYour order has been placed successfully!`;
    
    alert(message);
    
    // Clear cart
    cart = [];
    updateCartUI();
    saveCartToStorage();
    
    // Close modal
    cartModal.style.display = 'none';
    document.body.style.overflow = 'auto';
});

// Local Storage
function saveCartToStorage() {
    localStorage.setItem('zeroCart', JSON.stringify(cart));
}

function loadCartFromStorage() {
    const savedCart = localStorage.getItem('zeroCart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
    }
}

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

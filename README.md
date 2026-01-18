# Zero Store - Modern React E-commerce Website

A beautiful, modern e-commerce website built with React.js, featuring a complete shopping experience with product browsing, cart management, and contact forms.

## 🚀 Features

- **Modern React Architecture**: Built with React 18 and React Router 6
- **Shopping Cart**: Full cart functionality with localStorage persistence
- **Product Filtering**: Filter products by category (Electronics, Clothing, Books, Accessories)
- **Responsive Design**: Mobile-first design that works on all devices
- **Contact Form**: Fully functional contact form with validation
- **About Page**: Informative about page with store details
- **Context API**: State management using React Context for cart

## 📦 Tech Stack

- React 18.2.0
- React Router DOM 6.20.0
- CSS3 with custom properties
- Modern JavaScript (ES6+)

## 🛠️ Installation

1. **Clone or navigate to the project directory:**
   ```bash
   cd /Users/odaialmasri/Shefo-Web-Site
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

4. **Open your browser:**
   The app will automatically open at `http://localhost:3000`

## 📁 Project Structure

```
zero-store/
├── public/
│   ├── index.html
│   └── manifest.json
├── src/
│   ├── components/
│   │   ├── Header.js
│   │   ├── Footer.js
│   │   ├── ProductCard.js
│   │   └── CartModal.js
│   ├── context/
│   │   └── CartContext.js
│   ├── data/
│   │   └── products.js
│   ├── pages/
│   │   ├── Home.js
│   │   ├── About.js
│   │   └── Contact.js
│   ├── App.js
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

## 🎯 Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner

## ✨ Key Features

### Shopping Cart
- Add/remove products
- Update quantities
- Persistent cart using localStorage
- Real-time total calculation

### Product Management
- 12+ products across 4 categories
- Category filtering
- Product search ready (can be extended)

### Pages
- **Home**: Product listings with hero section
- **About**: Store information and mission
- **Contact**: Contact form with validation

## 🎨 Styling

The project uses CSS3 with CSS custom properties for theming:
- Primary Color: #4a90e2
- Secondary Color: #50c878
- Accent Color: #ff6b6b
- Dark Color: #2c3e50

All styles are in `src/index.css` and use modern CSS features like:
- CSS Grid and Flexbox
- CSS Animations
- CSS Custom Properties
- Responsive Design

## 📱 Responsive Design

The website is fully responsive and optimized for:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (< 768px)

## 🔧 Customization

### Adding Products
Edit `src/data/products.js` to add or modify products.

### Changing Theme Colors
Update CSS custom properties in `src/index.css`:
```css
:root {
  --primary-color: #4a90e2;
  --secondary-color: #50c878;
  --accent-color: #ff6b6b;
}
```

## 📄 License

This project is open source and available for personal and commercial use.

## 👨‍💻 Author

Zero Store Development Team

---

Built with ❤️ using React.js

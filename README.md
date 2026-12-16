# Zero Store - Modern React E-commerce Website

A demo online store built with React: browse products, filter them by category and manage a shopping cart. There is no payment or backend.

## 🚀 Features

- **Modern React Architecture**: Built with React 18 and React Router 6
- **Shopping Cart**: Full cart functionality with localStorage persistence
- **Product Filtering**: Filter products by category (Electronics, Clothing, Books, Accessories)
- **Responsive Design**: Mobile-first design that works on all devices
- **Contact Form**: Contact form with validation (demo: it shows a confirmation and does not send a message)
- **About Page**: Informative about page with store details
- **Context API**: State management using React Context for cart

## 📦 Tech Stack

- React 18.2.0
- React Router DOM 6.20.0
- CSS3 with custom properties
- Modern JavaScript (ES6+)

## 🛠️ Installation

1. **Clone the project:**
   ```bash
   git clone https://github.com/Odai-Almasri/zero-store.git
   cd zero-store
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
- `npm run build` - Builds the app for production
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

The HTML, CSS and JavaScript files in the root folder (`index.html`, `about.html`, `contact.html`, `script.js`, `contact.js`, `styles.css`) are the earlier version without React.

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

[Odai Almasri](https://github.com/Odai-Almasri)

---

Built with ❤️ using React.js

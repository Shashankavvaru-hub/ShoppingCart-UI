# ShopMate - React Shopping Cart UI

A modern, responsive shopping cart application built with React, Vite, and Tailwind CSS. This project demonstrates a complete e-commerce product catalog with cart functionality, featuring a clean UI and smooth user experience.

## 🚀 Features

- **Product Catalog**: Browse through a collection of tech products with images, descriptions, and pricing
- **Shopping Cart**: Add items to cart with quantity management
- **Cart Management**: View cart items, remove individual items, or clear entire cart
- **Responsive Design**: Mobile-first design that works on all screen sizes
- **Real-time Updates**: Cart count and total price update instantly
- **Modern UI**: Clean, professional interface with Tailwind CSS styling

## 🛠️ Tech Stack

- **Frontend Framework**: React 19.1.1
- **Build Tool**: Vite 7.1.7
- **Styling**: Tailwind CSS 4.1.14
- **Icons**: React Icons 5.5.0
- **Mock API**: JSON Server 1.0.0-beta.3
- **Linting**: ESLint 9.36.0

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ShoppingCart-UI
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the JSON Server (Mock API)**
   ```bash
   npm run json-server
   ```
   This will start the mock API server on `http://localhost:8000`

4. **Start the development server**
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:5173`

## 🎯 Usage

### Running the Application

1. **Development Mode**
   ```bash
   npm run dev
   ```

2. **Build for Production**
   ```bash
   npm run build
   ```

3. **Preview Production Build**
   ```bash
   npm run preview
   ```

4. **Run Linting**
   ```bash
   npm run lint
   ```

5. **Start Mock API Server**
   ```bash
   npm run json-server
   ```

### Application Features

- **Browse Products**: View the product catalog with images, names, descriptions, and prices
- **Add to Cart**: Click "Add To Cart" button on any product card
- **View Cart**: Click the shopping cart icon in the header to see cart contents
- **Manage Quantities**: Items automatically increment quantity when added multiple times
- **Remove Items**: Remove individual items from the cart dropdown
- **Clear Cart**: Clear all items at once with the "Clear Cart" button
- **Real-time Total**: See the total price update automatically

## 📁 Project Structure

```
ShoppingCart-UI/
├── public/
│   ├── images/           # Product images
│   │   ├── product-1.png
│   │   ├── product-2.png
│   │   └── ...
│   └── vite.svg
├── src/
│   ├── components/       # React components
│   │   ├── Header.jsx    # Navigation header with cart
│   │   ├── ProductCard.jsx # Individual product display
│   │   └── ProductList.jsx # Product grid container
│   ├── context/          # React Context providers
│   │   ├── CartContext.jsx    # Cart state management
│   │   └── ProductContext.jsx # Product data management
│   ├── data/
│   │   └── db.json       # Mock product data
│   ├── assets/
│   │   └── react.svg
│   ├── App.jsx           # Main application component
│   ├── main.jsx          # Application entry point
│   └── index.css         # Global styles
├── index.html            # HTML template
├── package.json          # Dependencies and scripts
├── vite.config.js        # Vite configuration
└── README.md
```

## 🔧 Configuration

### Vite Configuration
The project uses Vite with React and Tailwind CSS plugins configured in [`vite.config.js`](vite.config.js:1).

### Tailwind CSS
Tailwind CSS is configured as a Vite plugin for optimal performance and development experience.

### JSON Server
Mock API data is served from [`src/data/db.json`](src/data/db.json:1) containing product information including:
- Product ID, name, description
- Price and quantity
- Category and rating
- Image paths

## 🎨 Components Overview

### [`Header.jsx`](src/components/Header.jsx:1)
- Displays the ShopMate brand logo
- Shopping cart icon with item count badge
- Dropdown cart view with item management
- Total price calculation

### [`ProductCard.jsx`](src/components/ProductCard.jsx:1)
- Individual product display component
- Product image, name, description, and price
- Add to cart functionality

### [`ProductList.jsx`](src/components/ProductList.jsx:1)
- Grid layout for product cards
- Loading and error state handling
- Responsive design (1-3 columns based on screen size)

## 🔄 State Management

### Cart Context ([`CartContext.jsx`](src/context/CartContext.jsx:1))
- Manages cart state across the application
- Functions: `addToCart`, `removeFromCart`, `clearCart`
- Automatic quantity management for duplicate items

### Product Context ([`ProductContext.jsx`](src/context/ProductContext.jsx:1))
- Fetches product data from JSON Server
- Handles loading and error states
- Provides products to components

## 🎯 Key Features Implementation

### Cart Functionality
- **Add Items**: Products are added with quantity tracking
- **Duplicate Handling**: Adding existing items increments quantity
- **Remove Items**: Individual item removal from cart
- **Clear Cart**: Remove all items at once
- **Real-time Updates**: Cart count and total update instantly

### Responsive Design
- Mobile-first approach with Tailwind CSS
- Grid layout adapts from 1 column (mobile) to 3 columns (desktop)
- Touch-friendly interface elements

### User Experience
- Loading states during data fetching
- Error handling for API failures
- Smooth hover effects and transitions
- Intuitive cart dropdown interface

## 🚀 Deployment

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Deploy the `dist` folder** to your preferred hosting service

3. **Set up JSON Server** on your backend or replace with a real API

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🔮 Future Enhancements

- User authentication and profiles
- Product search and filtering
- Checkout process integration
- Payment gateway integration
- Order history and tracking
- Product reviews and ratings
- Wishlist functionality
- Admin panel for product management

---


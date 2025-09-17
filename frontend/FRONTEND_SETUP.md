# E-Commerce Frontend Setup

## Overview
This React frontend application provides a complete e-commerce experience with authentication, product catalog, shopping cart, wishlist, and order management.

## Features Implemented

### ✅ Authentication System
- **Login/Register pages** connected to `/api/User` and `/api/User/login`
- **JWT token storage** in localStorage
- **Protected routes** for cart, wishlist, orders, and profile
- **Automatic token refresh** and logout on 401 errors

### ✅ Product Catalog
- **Demo products** with hardcoded data for immediate UI display
- **API integration** with `/api/Product` endpoints
- **Product cards** with image, brand, price, and size information
- **Search and filtering** by category, price range, and text
- **Responsive grid layout** with Tailwind CSS

### ✅ Product Detail Page
- **Product information** display with images and descriptions
- **Size selection** with visual buttons
- **Quantity selection** with +/- controls
- **Add to Cart/Wishlist** functionality
- **Breadcrumb navigation**

### ✅ Shopping Cart
- **Add/remove items** with quantity management
- **Price calculations** with subtotal, delivery, and discounts
- **Discount codes** (try "WELCOME10" for 10% off)
- **Free shipping** threshold ($100+)
- **Persistent storage** in localStorage

### ✅ Wishlist
- **Save products** for later viewing
- **Add to cart** from wishlist
- **Remove items** from wishlist
- **Persistent storage** in localStorage

### ✅ Order Management
- **Checkout process** with shipping and payment forms
- **Order creation** via `/api/Order` and `/api/OrderItem`
- **Order history** in user profile
- **Order confirmation** with order ID

### ✅ Navigation
- **Responsive navbar** with cart and wishlist counts
- **Mobile-friendly** hamburger menu
- **Protected route** indicators
- **User authentication** status display

## Technology Stack

- **React 18** with functional components and hooks
- **Redux Toolkit** for state management
- **React Router v6** for navigation
- **Tailwind CSS** for styling
- **Axios** for API calls with JWT authentication
- **localStorage** for persistent data

## File Structure

```
src/
├── components/
│   ├── auth/           # Login/Register forms
│   ├── cards/          # Product cards
│   └── layout/         # Navbar, ProtectedRoute
├── pages/              # Main page components
├── store/
│   ├── reducers/       # Redux slices
│   └── store.js        # Store configuration
├── api/                # API client configurations
├── data/               # Demo product data
└── styles/             # Global styles
```

## API Integration

The frontend connects to your ASP.NET Core Web API with the following endpoints:

- **User**: `/api/User` (GET, POST, PUT, DELETE, login)
- **Product**: `/api/Product` (GET, POST, PUT, DELETE)
- **ProductSize**: `/api/ProductSize` (GET, POST, PUT, DELETE)
- **Order**: `/api/Order` (GET, POST, PUT, DELETE)
- **OrderItem**: `/api/OrderItem` (GET, POST, PUT, DELETE)

## Demo Data

The application includes 8 demo products with:
- Nike, Adidas, Jordan, Converse, Vans, New Balance, Puma, Reebok brands
- Various categories (Sneakers, Running, Basketball, Casual, etc.)
- Price range from $65 to $185
- Multiple sizes available
- High-quality product images from Unsplash

## Getting Started

1. **Install dependencies**:
   ```bash
   cd frontend
   npm install
   ```

2. **Update API URL** in `src/api/axiosConfig.js`:
   ```javascript
   const BASE_URL = 'https://localhost:7089/api'; // Your backend URL
   ```

3. **Start development server**:
   ```bash
   npm start
   ```

4. **Access the application**:
   - Open http://localhost:3000
   - Register a new account or use existing credentials
   - Browse products, add to cart, and place orders

## Key Features

### Authentication Flow
1. User registers/logs in via `/authentication`
2. JWT token stored in localStorage
3. Token automatically included in API requests
4. Protected routes redirect to login if not authenticated

### Shopping Flow
1. Browse products on `/shop` or home page
2. Click product to view details on `/product/:id`
3. Select size and add to cart
4. Review cart on `/cart`
5. Proceed to checkout on `/checkout`
6. Fill shipping/payment info and place order
7. View order history in `/profile`

### State Management
- **Auth state**: User info, token, authentication status
- **Product state**: Product list, selected product, filters
- **Cart state**: Items, quantities, totals, discounts
- **Wishlist state**: Saved products with timestamps

## Customization

### Adding New Products
Update `src/data/demoProducts.js` with your product data structure.

### Styling
All components use Tailwind CSS classes. Modify colors, spacing, and layout as needed.

### API Endpoints
Update API calls in `src/api/` files to match your backend structure.

## Production Deployment

1. **Build the application**:
   ```bash
   npm run build
   ```

2. **Deploy** the `build/` folder to your hosting service

3. **Update API URL** to production backend URL

The application is production-ready with error handling, loading states, and responsive design.

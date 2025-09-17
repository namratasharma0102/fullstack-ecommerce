# E-Commerce Frontend

A modern React frontend application that integrates with an ASP.NET Core Web API backend for e-commerce functionality.

## Features

- **Authentication**: JWT-based login/register system
- **Product Management**: View, add, edit, and delete products
- **Product Size Management**: Manage product variations with different sizes
- **Order Management**: Create, view, update, and delete orders
- **Order Item Management**: Manage individual items within orders
- **User Profile**: View and update user information
- **Responsive Design**: Mobile-friendly UI with TailwindCSS
- **State Management**: Redux Toolkit for global state management
- **Protected Routes**: JWT-protected pages for authenticated users

## Tech Stack

- **React 18** - Frontend framework
- **Redux Toolkit** - State management
- **React Router DOM** - Client-side routing
- **Axios** - HTTP client with JWT interceptor
- **TailwindCSS** - Utility-first CSS framework

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Running ASP.NET Core Web API backend

## Installation

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Update the API base URL in `src/api/axiosConfig.js` to match your backend URL:
   ```javascript
   const BASE_URL = 'https://localhost:7000/api'; // Update this URL
   ```

## Running the Application

1. Start the development server:
   ```bash
   npm start
   ```

2. Open your browser and navigate to `http://localhost:3000`

## Project Structure

```
src/
├── api/                    # API service files
│   ├── axiosConfig.js     # Axios configuration with JWT interceptor
│   ├── userApi.js         # User-related API calls
│   ├── productApi.js      # Product-related API calls
│   ├── productSizeApi.js  # Product size API calls
│   ├── orderApi.js        # Order API calls
│   └── orderItemApi.js    # Order item API calls
├── components/            # Reusable components
│   ├── auth/              # Authentication components
│   ├── cards/             # Card components for displaying data
│   ├── forms/             # Form components
│   ├── layout/            # Layout components (Navbar, etc.)
│   └── ProtectedRoute.js   # Route protection wrapper
├── pages/                 # Page components
│   ├── Authentication.js  # Login/Register page
│   ├── Profile.js         # User profile page
│   ├── Products.js        # Products listing and management
│   ├── ProductSizes.js    # Product sizes management
│   ├── Orders.js          # Orders management
│   └── OrderItems.js      # Order items management
├── store/                 # Redux store configuration
│   ├── slices/            # Redux slices for different entities
│   └── index.js           # Store configuration
└── App.js                 # Main application component
```

## API Integration

The frontend integrates with the following backend endpoints:

### User Management
- `GET /api/User` - Get all users (JWT required)
- `POST /api/User` - Register new user
- `GET /api/User/{userId}` - Get user details
- `PUT /api/User/{userId}` - Update user details
- `DELETE /api/User/{userId}` - Delete user
- `POST /api/User/login` - Login and get JWT token

### Products
- `GET /api/Product` - Get all products
- `POST /api/Product` - Add new product (JWT required)
- `GET /api/Product/{productId}` - Get product by ID
- `PUT /api/Product/{productId}` - Update product (JWT required)
- `DELETE /api/Product/{productId}` - Delete product (JWT required)

### Product Sizes
- `GET /api/ProductSize` - Get all product sizes
- `POST /api/ProductSize` - Add product size (JWT required)
- `GET /api/ProductSize/{productId}` - Get sizes for a product
- `GET /api/ProductSize/{id}/size` - Get single size
- `PUT /api/ProductSize/{productSizeId}` - Update size (JWT required)
- `DELETE /api/ProductSize/{productSizeId}` - Delete size (JWT required)

### Orders
- `GET /api/Order` - Get all orders
- `POST /api/Order` - Create order (JWT required)
- `GET /api/Order/{userId}` - Get orders of logged-in user (JWT required)
- `PUT /api/Order/{orderId}` - Update order (JWT required)
- `DELETE /api/Order/{orderId}` - Delete order (JWT required)

### Order Items
- `GET /api/OrderItem` - Get all order items
- `POST /api/OrderItem` - Add order item (JWT required)
- `GET /api/OrderItem/{orderId}` - Get order items for order
- `PUT /api/OrderItem/{orderItemId}` - Update order item (JWT required)
- `DELETE /api/OrderItem/{orderItemId}` - Delete order item (JWT required)

## Authentication

The application uses JWT tokens for authentication:

1. **Login**: Users can log in with email and password
2. **Registration**: New users can create accounts
3. **Token Storage**: JWT tokens are stored in localStorage
4. **Auto-attachment**: Axios interceptor automatically adds JWT token to protected requests
5. **Auto-logout**: 401 responses automatically clear tokens and redirect to login

## Protected Routes

The following routes require authentication:
- `/profile` - User profile management
- `/admin` - Admin panel
- `/account` - Account settings

## Error Handling

- Global error handling for API calls
- User-friendly error messages
- Automatic token refresh handling
- Form validation with real-time feedback

## Responsive Design

The application is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile phones

## Development

To contribute to this project:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.
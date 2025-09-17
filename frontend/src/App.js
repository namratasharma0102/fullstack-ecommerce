import './styles/main.scss';
import { Routes, Route, useLocation } from 'react-router-dom';


// Import components
import Navbar from './components/layout/Navbar';
import ProtectedRoute from './components/ProtectedRoute';

// Import pages
import Home from "./pages/Home";
import Shop from './pages/Shop';
import ProductPage from './pages/ProductDetail';
import CartPage from "./pages/Cart";
import CheckoutPage from './pages/Checkout';
import Admin from "./pages/AdminPanel";
import Account from './pages/Account';
import Authentication from './pages/Authentication';
import Wishlist from './pages/Wishlist';

// Import new pages
import Profile from './pages/Profile';
import Products from './pages/Products';
import ProductSizes from './pages/ProductSizes';
import Orders from './pages/Orders';
import OrderItems from './pages/OrderItems';

function App() {
  const location = useLocation();
  const showNavbar = location.pathname !== '/checkout';
  
  return (
    <>
      {showNavbar && <Navbar />}
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<Home location={location} />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/products" element={<Products />} />
        <Route path="/product-sizes" element={<ProductSizes />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/order-items" element={<OrderItems />} />
        <Route path="/authentication" element={<Authentication />} />
        <Route path="/cart" element={
          <ProtectedRoute>
            <CartPage />
          </ProtectedRoute>
        } />
        <Route path="/checkout" element={
          <ProtectedRoute>
            <CheckoutPage />
          </ProtectedRoute>
        } />
        <Route path="/wishlist" element={
          <ProtectedRoute>
            <Wishlist />
          </ProtectedRoute>
        } />
        <Route path="/product/:id" element={<ProductPage />} />
        
        {/* Protected routes */}
        <Route path="/profile" element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        } />
        <Route path="/admin" element={
          <ProtectedRoute>
            <Admin />
          </ProtectedRoute>
        } />
        <Route path="/account" element={
          <ProtectedRoute>
            <Account />
          </ProtectedRoute>
        } />
      </Routes>
    </>
  );
}

export default App;
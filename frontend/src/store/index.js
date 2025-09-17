import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import userReducer from './slices/userSlice';
import productReducer from './slices/productSlice';
import productSizeReducer from './slices/productSizeSlice';
import orderReducer from './slices/orderSlice';
import orderItemReducer from './slices/orderItemSlice';
import cartReducer from './reducers/cartSlice';
import wishlistReducer from './reducers/wishlistSlice';

const store = configureStore({
  reducer: {
    auth: authReducer,
    users: userReducer,
    products: productReducer,
    productSizes: productSizeReducer,
    orders: orderReducer,
    orderItems: orderItemReducer,
    cart: cartReducer,
    wishlist: wishlistReducer,
  },
  devTools: process.env.NODE_ENV !== 'production'
});

export default store;


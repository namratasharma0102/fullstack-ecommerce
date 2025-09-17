import { combineReducers } from '@reduxjs/toolkit';
import cartReducer from './cartSlice';
import productReducer from './productSlice';
import sizeReducer from './sizeSlice';
import authReducer from '../slices/authSlice';
import wishlistReducer from "./wishlistSlice"

const rootReducer = combineReducers({
  cart: cartReducer,
  product: productReducer,
  productSize: sizeReducer,
  auth: authReducer,
  wishlist: wishlistReducer,
});

export default rootReducer;
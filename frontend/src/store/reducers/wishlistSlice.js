import { createSlice } from '@reduxjs/toolkit';

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState: {
    items: localStorage.getItem('wishlist')
      ? JSON.parse(localStorage.getItem('wishlist'))
      : [],
  },
  reducers: {
    addToWishlist: (state, action) => {
      const { productId, name, brand, price, image } = action.payload;
      const itemIndex = state.items.findIndex((item) => item.productId === productId);
      
      if (itemIndex === -1) {
        state.items.push({
          productId,
          name,
          brand,
          price,
          image,
          addedAt: new Date().toISOString()
        });
        localStorage.setItem('wishlist', JSON.stringify(state.items));
      }
    },
    
    removeFromWishlist: (state, action) => {
      const { productId } = action.payload;
      state.items = state.items.filter((item) => item.productId !== productId);
      localStorage.setItem('wishlist', JSON.stringify(state.items));
    },
    
    clearWishlist: (state) => {
      state.items = [];
      localStorage.removeItem('wishlist');
    },
    
    isInWishlist: (state, action) => {
      const { productId } = action.payload;
      return state.items.some(item => item.productId === productId);
    }
  },
});

export const { addToWishlist, removeFromWishlist, clearWishlist, isInWishlist } =
  wishlistSlice.actions;

export default wishlistSlice.reducer;

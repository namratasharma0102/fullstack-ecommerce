import { createSlice } from '@reduxjs/toolkit';

export const DELIVERY_THRESHOLD = 100; // Free delivery threshold

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: localStorage.getItem('cartItems')
      ? JSON.parse(localStorage.getItem('cartItems'))
      : [],    
    subtotal: 0,
    delivery: 0,
    discount: 0,
    total: 0,
  },
  reducers: {
    addToCart: (state, action) => {
      const { productId, name, brand, price, image, size, quantity = 1 } = action.payload;
      
      // Check if item already exists with same productId and size
      const existingItem = state.items.find(item => 
        item.productId === productId && item.size === size
      );
      
      if (existingItem) {
        existingItem.quantity += quantity;
      } else {
        state.items.push({ 
          productId, 
          name, 
          brand, 
          price, 
          image, 
          size, 
          quantity 
        });
      }
      
      localStorage.setItem('cartItems', JSON.stringify(state.items));
      
      // Recalculate totals
      cartSlice.caseReducers.calculateTotals(state);
    },
    
    removeFromCart: (state, action) => {
      const { productId, size } = action.payload; 
      state.items = state.items.filter(item => 
        !(item.productId === productId && item.size === size)
      ); 
      localStorage.setItem('cartItems', JSON.stringify(state.items));
      
      // Recalculate totals
      cartSlice.caseReducers.calculateTotals(state);
    },
    
    updateQuantity: (state, action) => {
      const { productId, size, quantity } = action.payload;
      const item = state.items.find(item => 
        item.productId === productId && item.size === size
      );
      
      if (item) {
        if (quantity <= 0) {
          // Remove item if quantity is 0 or negative
          state.items = state.items.filter(item => 
            !(item.productId === productId && item.size === size)
          );
        } else {
          item.quantity = quantity;
        }
        localStorage.setItem('cartItems', JSON.stringify(state.items));
        
        // Recalculate totals
        cartSlice.caseReducers.calculateTotals(state);
      }
    },
    
    clearCart: (state) => {
      state.items = [];
      state.subtotal = 0;
      state.delivery = 0;
      state.discount = 0;
      state.total = 0;
      localStorage.removeItem('cartItems');
    },
    
    calculateTotals: (state) => {
      const subtotal = state.items.reduce((acc, item) => 
        acc + (item.price * item.quantity), 0
      );
      
      state.subtotal = subtotal;
      
      // Calculate delivery cost
      if (subtotal >= DELIVERY_THRESHOLD) {
        state.delivery = 0;
      } else {
        state.delivery = 10; // $10 delivery fee
      }
      
      // Calculate total
      state.total = subtotal + state.delivery - (subtotal * state.discount);
    },
    
    applyDiscount: (state, action) => {
      state.discount = action.payload.discount;
      cartSlice.caseReducers.calculateTotals(state);
    },
    
    removeDiscount: (state) => {
      state.discount = 0;
      cartSlice.caseReducers.calculateTotals(state);
    }
  }
});

export const { 
  addToCart, 
  removeFromCart, 
  updateQuantity, 
  clearCart, 
  calculateTotals, 
  applyDiscount, 
  removeDiscount 
} = cartSlice.actions;

export default cartSlice.reducer;

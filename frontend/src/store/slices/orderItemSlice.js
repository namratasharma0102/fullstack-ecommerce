import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { orderItemApi } from '../../api/orderItemApi';

// Async thunks
export const fetchAllOrderItems = createAsyncThunk(
  'orderItems/fetchAllOrderItems',
  async (_, { rejectWithValue }) => {
    try {
      const response = await orderItemApi.getAllOrderItems();
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch order items');
    }
  }
);

export const fetchOrderItemsByOrderId = createAsyncThunk(
  'orderItems/fetchOrderItemsByOrderId',
  async (orderId, { rejectWithValue }) => {
    try {
      const response = await orderItemApi.getOrderItemsByOrderId(orderId);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch order items');
    }
  }
);

export const addOrderItem = createAsyncThunk(
  'orderItems/addOrderItem',
  async (orderItemData, { rejectWithValue }) => {
    try {
      const response = await orderItemApi.addOrderItem(orderItemData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to add order item');
    }
  }
);

export const updateOrderItem = createAsyncThunk(
  'orderItems/updateOrderItem',
  async ({ orderItemId, orderItemData }, { rejectWithValue }) => {
    try {
      const response = await orderItemApi.updateOrderItem(orderItemId, orderItemData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update order item');
    }
  }
);

export const deleteOrderItem = createAsyncThunk(
  'orderItems/deleteOrderItem',
  async (orderItemId, { rejectWithValue }) => {
    try {
      await orderItemApi.deleteOrderItem(orderItemId);
      return orderItemId;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to delete order item');
    }
  }
);

const initialState = {
  orderItems: [],
  orderItemsByOrder: [],
  currentOrderItem: null,
  loading: false,
  error: null,
};

const orderItemSlice = createSlice({
  name: 'orderItems',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    clearCurrentOrderItem: (state) => {
      state.currentOrderItem = null;
    },
    clearOrderItemsByOrder: (state) => {
      state.orderItemsByOrder = [];
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch all order items
      .addCase(fetchAllOrderItems.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAllOrderItems.fulfilled, (state, action) => {
        state.loading = false;
        state.orderItems = action.payload;
        state.error = null;
      })
      .addCase(fetchAllOrderItems.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Fetch order items by order ID
      .addCase(fetchOrderItemsByOrderId.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchOrderItemsByOrderId.fulfilled, (state, action) => {
        state.loading = false;
        state.orderItemsByOrder = action.payload;
        state.error = null;
      })
      .addCase(fetchOrderItemsByOrderId.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Add order item
      .addCase(addOrderItem.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addOrderItem.fulfilled, (state, action) => {
        state.loading = false;
        state.orderItems.push(action.payload);
        state.error = null;
      })
      .addCase(addOrderItem.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Update order item
      .addCase(updateOrderItem.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateOrderItem.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.orderItems.findIndex(item => item.id === action.payload.id);
        if (index !== -1) {
          state.orderItems[index] = action.payload;
        }
        state.error = null;
      })
      .addCase(updateOrderItem.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Delete order item
      .addCase(deleteOrderItem.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteOrderItem.fulfilled, (state, action) => {
        state.loading = false;
        state.orderItems = state.orderItems.filter(item => item.id !== action.payload);
        state.error = null;
      })
      .addCase(deleteOrderItem.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearError, clearCurrentOrderItem, clearOrderItemsByOrder } = orderItemSlice.actions;
export default orderItemSlice.reducer;


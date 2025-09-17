import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { productSizeApi } from '../../api/productSizeApi';

// Async thunks
export const fetchAllProductSizes = createAsyncThunk(
  'productSizes/fetchAllProductSizes',
  async (_, { rejectWithValue }) => {
    try {
      const response = await productSizeApi.getAllProductSizes();
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch product sizes');
    }
  }
);

export const fetchSizesByProductId = createAsyncThunk(
  'productSizes/fetchSizesByProductId',
  async (productId, { rejectWithValue }) => {
    try {
      const response = await productSizeApi.getSizesByProductId(productId);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch product sizes');
    }
  }
);

export const fetchSizeById = createAsyncThunk(
  'productSizes/fetchSizeById',
  async (sizeId, { rejectWithValue }) => {
    try {
      const response = await productSizeApi.getSizeById(sizeId);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch product size');
    }
  }
);

export const addProductSize = createAsyncThunk(
  'productSizes/addProductSize',
  async (sizeData, { rejectWithValue }) => {
    try {
      const response = await productSizeApi.addProductSize(sizeData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to add product size');
    }
  }
);

export const updateProductSize = createAsyncThunk(
  'productSizes/updateProductSize',
  async ({ productSizeId, sizeData }, { rejectWithValue }) => {
    try {
      const response = await productSizeApi.updateProductSize(productSizeId, sizeData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update product size');
    }
  }
);

export const deleteProductSize = createAsyncThunk(
  'productSizes/deleteProductSize',
  async (productSizeId, { rejectWithValue }) => {
    try {
      await productSizeApi.deleteProductSize(productSizeId);
      return productSizeId;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to delete product size');
    }
  }
);

const initialState = {
  productSizes: [],
  productSizesByProduct: [],
  currentProductSize: null,
  loading: false,
  error: null,
};

const productSizeSlice = createSlice({
  name: 'productSizes',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    clearCurrentProductSize: (state) => {
      state.currentProductSize = null;
    },
    clearProductSizesByProduct: (state) => {
      state.productSizesByProduct = [];
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch all product sizes
      .addCase(fetchAllProductSizes.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAllProductSizes.fulfilled, (state, action) => {
        state.loading = false;
        state.productSizes = action.payload;
        state.error = null;
      })
      .addCase(fetchAllProductSizes.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Fetch sizes by product ID
      .addCase(fetchSizesByProductId.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSizesByProductId.fulfilled, (state, action) => {
        state.loading = false;
        state.productSizesByProduct = action.payload;
        state.error = null;
      })
      .addCase(fetchSizesByProductId.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Fetch size by ID
      .addCase(fetchSizeById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSizeById.fulfilled, (state, action) => {
        state.loading = false;
        state.currentProductSize = action.payload;
        state.error = null;
      })
      .addCase(fetchSizeById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Add product size
      .addCase(addProductSize.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addProductSize.fulfilled, (state, action) => {
        state.loading = false;
        state.productSizes.push(action.payload);
        state.error = null;
      })
      .addCase(addProductSize.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Update product size
      .addCase(updateProductSize.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateProductSize.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.productSizes.findIndex(size => size.id === action.payload.id);
        if (index !== -1) {
          state.productSizes[index] = action.payload;
        }
        state.error = null;
      })
      .addCase(updateProductSize.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Delete product size
      .addCase(deleteProductSize.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteProductSize.fulfilled, (state, action) => {
        state.loading = false;
        state.productSizes = state.productSizes.filter(size => size.id !== action.payload);
        state.error = null;
      })
      .addCase(deleteProductSize.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearError, clearCurrentProductSize, clearProductSizesByProduct } = productSizeSlice.actions;
export default productSizeSlice.reducer;


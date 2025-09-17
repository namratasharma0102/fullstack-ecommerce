import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { productApi } from '../../api/productApi';
import { demoProducts } from '../../data/demoProducts';

// Async thunks
export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async (_, { rejectWithValue }) => {
    try {
      const response = await productApi.getAllProducts();
      return response.data;
    } catch (error) {
      // If API fails, return demo products
      console.warn('API failed, using demo products:', error.message);
      return demoProducts;
    }
  }
);

export const fetchProductById = createAsyncThunk(
  'products/fetchProductById',
  async (productId, { rejectWithValue }) => {
    try {
      const response = await productApi.getProductById(productId);
      return response.data;
    } catch (error) {
      // If API fails, return demo product
      const demoProduct = demoProducts.find(p => p.productId === parseInt(productId));
      if (demoProduct) {
        return demoProduct;
      }
      return rejectWithValue(error.response?.data?.message || 'Product not found');
    }
  }
);

const initialState = {
  products: demoProducts, // Start with demo products
  selectedProduct: null,
  loading: false,
  error: null,
  status: 'idle',
  filter: {
    minPrice: null,
    maxPrice: null,
    sizes: [],
    category: null,
  },
  searchQuery: '',
};

const productSlice = createSlice({
  name: 'product',
  initialState,
  reducers: {
    setSelectedProduct: (state, action) => {
      state.selectedProduct = action.payload;
    },
    clearSelectedProduct: (state) => {
      state.selectedProduct = null;
    },
    filterProducts: (state, action) => {
      const { minPrice, maxPrice, sizes, category } = action.payload;
      state.filter = { minPrice, maxPrice, sizes, category };
      
      // Apply filters to products
      state.products = state.products.filter(product => {
        const isInPriceRange = (minPrice === null || product.price >= minPrice) && 
                              (maxPrice === null || product.price <= maxPrice);
        const hasSize = sizes.length === 0 || product.sizes.some(size => sizes.includes(size));
        const matchesCategory = category === null || product.category === category;
        return isInPriceRange && hasSize && matchesCategory;
      });
    },
    searchProducts: (state, action) => {
      state.searchQuery = action.payload;
      const query = action.payload.toLowerCase();
      
      if (query.length === 0) {
        state.products = demoProducts;
      } else {
        state.products = demoProducts.filter(product => {
          return (
            product.name.toLowerCase().includes(query) ||
            product.brand.toLowerCase().includes(query) ||
            product.description.toLowerCase().includes(query) ||
            product.category.toLowerCase().includes(query)
          );
        });
      }
    },
    clearFilters: (state) => {
      state.filter = {
        minPrice: null,
        maxPrice: null,
        sizes: [],
        category: null,
      };
      state.searchQuery = '';
      state.products = demoProducts;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
      state.loading = false;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = 'loading';
        state.loading = true;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.loading = false;
        state.products = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = 'failed';
        state.loading = false;
        state.error = action.payload;
        // Keep demo products on error
      })
      .addCase(fetchProductById.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchProductById.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedProduct = action.payload;
      })
      .addCase(fetchProductById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const {
  setSelectedProduct,
  clearSelectedProduct,
  filterProducts,
  searchProducts,
  clearFilters,
  setLoading,
  setError,
} = productSlice.actions;

export default productSlice.reducer;
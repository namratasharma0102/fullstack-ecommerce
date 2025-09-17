import apiClient from './axiosConfig';

export const productApi = {
  // Get all products
  getAllProducts: () => apiClient.get('/Product'),
  
  // Add new product (JWT required)
  addProduct: (productData) => apiClient.post('/Product', productData),
  
  // Get product by id
  getProductById: (productId) => apiClient.get(`/Product/${productId}`),
  
  // Update product (JWT required)
  updateProduct: (productId, productData) => apiClient.put(`/Product/${productId}`, productData),
  
  // Delete product (JWT required)
  deleteProduct: (productId) => apiClient.delete(`/Product/${productId}`),
};


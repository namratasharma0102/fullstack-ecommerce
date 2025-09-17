import apiClient from './axiosConfig';

export const productSizeApi = {
  // Get all product sizes
  getAllProductSizes: () => apiClient.get('/ProductSize'),
  
  // Add product size (JWT required)
  addProductSize: (sizeData) => apiClient.post('/ProductSize', sizeData),
  
  // Get sizes for a product
  getSizesByProductId: (productId) => apiClient.get(`/ProductSize/${productId}`),
  
  // Get single size
  getSizeById: (sizeId) => apiClient.get(`/ProductSize/${sizeId}/size`),
  
  // Update size (JWT required)
  updateProductSize: (productSizeId, sizeData) => apiClient.put(`/ProductSize/${productSizeId}`, sizeData),
  
  // Delete size (JWT required)
  deleteProductSize: (productSizeId) => apiClient.delete(`/ProductSize/${productSizeId}`),
};


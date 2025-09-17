import apiClient from './axiosConfig';

export const orderApi = {
  // Get all orders
  getAllOrders: () => apiClient.get('/Order'),
  
  // Create order (JWT required)
  createOrder: (orderData) => apiClient.post('/Order', orderData),
  
  // Get orders of logged-in user (JWT required)
  getOrdersByUserId: (userId) => apiClient.get(`/Order/${userId}`),
  
  // Update order (JWT required)
  updateOrder: (orderId, orderData) => apiClient.put(`/Order/${orderId}`, orderData),
  
  // Delete order (JWT required)
  deleteOrder: (orderId) => apiClient.delete(`/Order/${orderId}`),
};


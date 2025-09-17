import apiClient from './axiosConfig';

export const orderItemApi = {
  // Get all order items
  getAllOrderItems: () => apiClient.get('/OrderItem'),
  
  // Add order item (JWT required)
  addOrderItem: (orderItemData) => apiClient.post('/OrderItem', orderItemData),
  
  // Create order item (JWT required)
  createOrderItem: (orderItemData) => apiClient.post('/OrderItem', orderItemData),
  
  // Get order items for order
  getOrderItemsByOrderId: (orderId) => apiClient.get(`/OrderItem/${orderId}`),
  
  // Update order item (JWT required)
  updateOrderItem: (orderItemId, orderItemData) => apiClient.put(`/OrderItem/${orderItemId}`, orderItemData),
  
  // Delete order item (JWT required)
  deleteOrderItem: (orderItemId) => apiClient.delete(`/OrderItem/${orderItemId}`),
};


import apiClient from './axiosConfig';

export const userApi = {
  // Get all users (JWT required)
  getAllUsers: () => apiClient.get('/User'),
  
  // Register new user (no JWT required)
  registerUser: (userData) => apiClient.post('/User', userData),
  
  // Get user details (no JWT required)
  getUserById: (userId) => apiClient.get(`/User/${userId}`),
  
  // Update user details (no JWT required)
  updateUser: (userId, userData) => apiClient.put(`/User/${userId}`, userData),
  
  // Delete user (no JWT required)
  deleteUser: (userId) => apiClient.delete(`/User/${userId}`),
  
  // Login user (no JWT required)
  loginUser: (loginData) => apiClient.post('/User/login', loginData),
};


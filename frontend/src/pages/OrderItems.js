import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { 
  fetchAllOrderItems, 
  fetchOrderItemsByOrderId,
  addOrderItem, 
  updateOrderItem, 
  deleteOrderItem,
  clearError 
} from '../store/slices/orderItemSlice';
import { fetchAllOrders } from '../store/slices/orderSlice';
import OrderItemCard from '../components/cards/OrderItemCard';

const OrderItems = () => {
  const dispatch = useDispatch();
  const { orderItems, orderItemsByOrder, loading, error } = useSelector((state) => state.orderItems);
  const { orders } = useSelector((state) => state.orders);
  const { isAuthenticated } = useSelector((state) => state.auth);
  
  const [showForm, setShowForm] = useState(false);
  const [editingOrderItem, setEditingOrderItem] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedOrder, setSelectedOrder] = useState('');

  useEffect(() => {
    dispatch(fetchAllOrderItems());
    dispatch(fetchAllOrders());
  }, [dispatch]);

  const handleAddOrderItem = async (orderItemData) => {
    try {
      await dispatch(addOrderItem(orderItemData)).unwrap();
      setShowForm(false);
    } catch (error) {
      console.error('Failed to add order item:', error);
    }
  };

  const handleEditOrderItem = async (orderItemData) => {
    try {
      await dispatch(updateOrderItem({ orderItemId: editingOrderItem.id, orderItemData })).unwrap();
      setEditingOrderItem(null);
    } catch (error) {
      console.error('Failed to update order item:', error);
    }
  };

  const handleDeleteOrderItem = async (orderItemId) => {
    if (window.confirm('Are you sure you want to delete this order item?')) {
      try {
        await dispatch(deleteOrderItem(orderItemId)).unwrap();
      } catch (error) {
        console.error('Failed to delete order item:', error);
      }
    }
  };

  const filteredOrderItems = orderItems.filter(item => {
    const matchesSearch = item.id?.toString().includes(searchTerm) ||
                         item.productName?.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesOrder = !selectedOrder || item.orderId === parseInt(selectedOrder);
    
    return matchesSearch && matchesOrder;
  });

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold text-gray-900">Order Items</h1>
            {isAuthenticated && (
              <button
                onClick={() => setShowForm(true)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium"
              >
                Add Order Item
              </button>
            )}
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <input
              type="text"
              placeholder="Search order items..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            />
            <select
              value={selectedOrder}
              onChange={(e) => setSelectedOrder(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">All Orders</option>
              {orders.map((order) => (
                <option key={order.id} value={order.id}>
                  Order #{order.id}
                </option>
              ))}
            </select>
          </div>
        </div>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
            <button
              onClick={() => dispatch(clearError())}
              className="ml-4 text-red-600 hover:text-red-800"
            >
              ×
            </button>
          </div>
        )}

        {showForm && (
          <div className="mb-8 bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Add New Order Item</h2>
            <form onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.target);
              const orderItemData = {
                orderId: parseInt(formData.get('orderId')),
                productId: parseInt(formData.get('productId')),
                productSizeId: formData.get('productSizeId') ? parseInt(formData.get('productSizeId')) : null,
                quantity: parseInt(formData.get('quantity')),
                price: parseFloat(formData.get('price')),
                productName: formData.get('productName'),
              };
              handleAddOrderItem(orderItemData);
            }} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="orderId" className="block text-sm font-medium text-gray-700">
                    Order *
                  </label>
                  <select
                    id="orderId"
                    name="orderId"
                    required
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="">Select Order</option>
                    {orders.map((order) => (
                      <option key={order.id} value={order.id}>
                        Order #{order.id}
                      </option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label htmlFor="productId" className="block text-sm font-medium text-gray-700">
                    Product ID *
                  </label>
                  <input
                    type="number"
                    id="productId"
                    name="productId"
                    required
                    min="1"
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="productSizeId" className="block text-sm font-medium text-gray-700">
                    Product Size ID
                  </label>
                  <input
                    type="number"
                    id="productSizeId"
                    name="productSizeId"
                    min="1"
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                
                <div>
                  <label htmlFor="quantity" className="block text-sm font-medium text-gray-700">
                    Quantity *
                  </label>
                  <input
                    type="number"
                    id="quantity"
                    name="quantity"
                    required
                    min="1"
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="price" className="block text-sm font-medium text-gray-700">
                    Price *
                  </label>
                  <input
                    type="number"
                    id="price"
                    name="price"
                    required
                    min="0"
                    step="0.01"
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                
                <div>
                  <label htmlFor="productName" className="block text-sm font-medium text-gray-700">
                    Product Name
                  </label>
                  <input
                    type="text"
                    id="productName"
                    name="productName"
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>
              
              <div className="flex justify-end space-x-4">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
                >
                  {loading ? 'Adding...' : 'Add Order Item'}
                </button>
              </div>
            </form>
          </div>
        )}

        {loading && !orderItems.length ? (
          <div className="text-center py-8">
            <div className="text-gray-600">Loading order items...</div>
          </div>
        ) : filteredOrderItems.length === 0 ? (
          <div className="text-center py-8">
            <div className="text-gray-600">
              {searchTerm || selectedOrder ? 'No order items found matching your criteria.' : 'No order items available.'}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredOrderItems.map((orderItem) => (
              <OrderItemCard
                key={orderItem.id}
                orderItem={orderItem}
                onEdit={setEditingOrderItem}
                onDelete={handleDeleteOrderItem}
                showActions={isAuthenticated}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderItems;


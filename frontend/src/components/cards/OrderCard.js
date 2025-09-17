import React from 'react';
import { Link } from 'react-router-dom';

const OrderCard = ({ order, onEdit, onDelete, showActions = false }) => {
  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'processing':
        return 'bg-blue-100 text-blue-800';
      case 'shipped':
        return 'bg-purple-100 text-purple-800';
      case 'delivered':
        return 'bg-green-100 text-green-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">
              Order #{order.id}
            </h3>
            <p className="text-sm text-gray-600">
              User ID: {order.userId}
            </p>
          </div>
          {showActions && (
            <div className="flex space-x-2">
              <button
                onClick={() => onEdit(order)}
                className="text-blue-600 hover:text-blue-800 text-sm font-medium"
              >
                Edit
              </button>
              <button
                onClick={() => onDelete(order.id)}
                className="text-red-600 hover:text-red-800 text-sm font-medium"
              >
                Delete
              </button>
            </div>
          )}
        </div>
        
        <div className="flex justify-between items-center mb-4">
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
            {order.status || 'Unknown'}
          </span>
          <span className="text-lg font-bold text-green-600">
            ${order.totalAmount?.toFixed(2) || '0.00'}
          </span>
        </div>
        
        <div className="text-sm text-gray-600 mb-4">
          <p>Order Date: {new Date(order.orderDate).toLocaleDateString()}</p>
          {order.shippingAddress && (
            <p>Shipping: {order.shippingAddress}</p>
          )}
        </div>
        
        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-500">
            Items: {order.orderItems?.length || 0}
          </span>
          <Link
            to={`/orders/${order.id}`}
            className="text-blue-600 hover:text-blue-800 text-sm font-medium"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default OrderCard;


import React from 'react';

const OrderItemCard = ({ orderItem, onEdit, onDelete, showActions = false }) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">
              Order Item #{orderItem.id}
            </h3>
            <p className="text-sm text-gray-600">
              Order ID: {orderItem.orderId}
            </p>
          </div>
          {showActions && (
            <div className="flex space-x-2">
              <button
                onClick={() => onEdit(orderItem)}
                className="text-blue-600 hover:text-blue-800 text-sm font-medium"
              >
                Edit
              </button>
              <button
                onClick={() => onDelete(orderItem.id)}
                className="text-red-600 hover:text-red-800 text-sm font-medium"
              >
                Delete
              </button>
            </div>
          )}
        </div>
        
        <div className="flex justify-between items-center mb-4">
          <span className="text-lg font-bold text-green-600">
            ${orderItem.price?.toFixed(2) || '0.00'}
          </span>
          <span className="text-sm text-gray-500">
            Qty: {orderItem.quantity || 0}
          </span>
        </div>
        
        <div className="text-sm text-gray-600 mb-4">
          <p>Product ID: {orderItem.productId}</p>
          {orderItem.productSizeId && (
            <p>Size ID: {orderItem.productSizeId}</p>
          )}
          {orderItem.productName && (
            <p>Product: {orderItem.productName}</p>
          )}
        </div>
        
        <div className="text-sm text-gray-500">
          Total: ${((orderItem.price || 0) * (orderItem.quantity || 0)).toFixed(2)}
        </div>
      </div>
    </div>
  );
};

export default OrderItemCard;


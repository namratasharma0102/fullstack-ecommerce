import React from 'react';

const ProductSizeCard = ({ productSize, onEdit, onDelete, showActions = false }) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">
              Size: {productSize.size}
            </h3>
            <p className="text-sm text-gray-600">
              Product ID: {productSize.productId}
            </p>
          </div>
          {showActions && (
            <div className="flex space-x-2">
              <button
                onClick={() => onEdit(productSize)}
                className="text-blue-600 hover:text-blue-800 text-sm font-medium"
              >
                Edit
              </button>
              <button
                onClick={() => onDelete(productSize.id)}
                className="text-red-600 hover:text-red-800 text-sm font-medium"
              >
                Delete
              </button>
            </div>
          )}
        </div>
        
        <div className="flex justify-between items-center mb-4">
          <span className="text-lg font-bold text-green-600">
            ${productSize.price?.toFixed(2) || '0.00'}
          </span>
          <span className="text-sm text-gray-500">
            Stock: {productSize.stockQuantity || 0}
          </span>
        </div>
        
        <div className="text-sm text-gray-600">
          <p>SKU: {productSize.sku || 'N/A'}</p>
          {productSize.color && (
            <p>Color: {productSize.color}</p>
          )}
          {productSize.material && (
            <p>Material: {productSize.material}</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductSizeCard;


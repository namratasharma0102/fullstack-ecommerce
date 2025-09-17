import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { 
  fetchAllProductSizes, 
  addProductSize, 
  updateProductSize, 
  deleteProductSize,
  clearError 
} from '../store/slices/productSizeSlice';
import { fetchAllProducts } from '../store/slices/productSlice';
import ProductSizeCard from '../components/cards/ProductSizeCard';

const ProductSizes = () => {
  const dispatch = useDispatch();
  const { productSizes, loading, error } = useSelector((state) => state.productSizes);
  const { products } = useSelector((state) => state.products);
  const { isAuthenticated } = useSelector((state) => state.auth);
  
  const [showForm, setShowForm] = useState(false);
  const [editingProductSize, setEditingProductSize] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProduct, setSelectedProduct] = useState('');

  useEffect(() => {
    dispatch(fetchAllProductSizes());
    dispatch(fetchAllProducts());
  }, [dispatch]);

  const handleAddProductSize = async (sizeData) => {
    try {
      await dispatch(addProductSize(sizeData)).unwrap();
      setShowForm(false);
    } catch (error) {
      console.error('Failed to add product size:', error);
    }
  };

  const handleEditProductSize = async (sizeData) => {
    try {
      await dispatch(updateProductSize({ productSizeId: editingProductSize.id, sizeData })).unwrap();
      setEditingProductSize(null);
    } catch (error) {
      console.error('Failed to update product size:', error);
    }
  };

  const handleDeleteProductSize = async (productSizeId) => {
    if (window.confirm('Are you sure you want to delete this product size?')) {
      try {
        await dispatch(deleteProductSize(productSizeId)).unwrap();
      } catch (error) {
        console.error('Failed to delete product size:', error);
      }
    }
  };

  const filteredProductSizes = productSizes.filter(size => {
    const matchesSearch = size.size?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         size.color?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         size.material?.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesProduct = !selectedProduct || size.productId === parseInt(selectedProduct);
    
    return matchesSearch && matchesProduct;
  });

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold text-gray-900">Product Sizes</h1>
            {isAuthenticated && (
              <button
                onClick={() => setShowForm(true)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium"
              >
                Add Product Size
              </button>
            )}
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <input
              type="text"
              placeholder="Search sizes..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            />
            <select
              value={selectedProduct}
              onChange={(e) => setSelectedProduct(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">All Products</option>
              {products.map((product) => (
                <option key={product.id} value={product.id}>
                  {product.name}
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
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Add New Product Size</h2>
            <form onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.target);
              const sizeData = {
                productId: parseInt(formData.get('productId')),
                size: formData.get('size'),
                price: parseFloat(formData.get('price')),
                stockQuantity: parseInt(formData.get('stockQuantity')),
                sku: formData.get('sku'),
                color: formData.get('color'),
                material: formData.get('material'),
              };
              handleAddProductSize(sizeData);
            }} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="productId" className="block text-sm font-medium text-gray-700">
                    Product *
                  </label>
                  <select
                    id="productId"
                    name="productId"
                    required
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="">Select Product</option>
                    {products.map((product) => (
                      <option key={product.id} value={product.id}>
                        {product.name}
                      </option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label htmlFor="size" className="block text-sm font-medium text-gray-700">
                    Size *
                  </label>
                  <input
                    type="text"
                    id="size"
                    name="size"
                    required
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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
                  <label htmlFor="stockQuantity" className="block text-sm font-medium text-gray-700">
                    Stock Quantity *
                  </label>
                  <input
                    type="number"
                    id="stockQuantity"
                    name="stockQuantity"
                    required
                    min="0"
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                
                <div>
                  <label htmlFor="sku" className="block text-sm font-medium text-gray-700">
                    SKU
                  </label>
                  <input
                    type="text"
                    id="sku"
                    name="sku"
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="color" className="block text-sm font-medium text-gray-700">
                    Color
                  </label>
                  <input
                    type="text"
                    id="color"
                    name="color"
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                
                <div>
                  <label htmlFor="material" className="block text-sm font-medium text-gray-700">
                    Material
                  </label>
                  <input
                    type="text"
                    id="material"
                    name="material"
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
                  {loading ? 'Adding...' : 'Add Product Size'}
                </button>
              </div>
            </form>
          </div>
        )}

        {loading && !productSizes.length ? (
          <div className="text-center py-8">
            <div className="text-gray-600">Loading product sizes...</div>
          </div>
        ) : filteredProductSizes.length === 0 ? (
          <div className="text-center py-8">
            <div className="text-gray-600">
              {searchTerm || selectedProduct ? 'No product sizes found matching your criteria.' : 'No product sizes available.'}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProductSizes.map((productSize) => (
              <ProductSizeCard
                key={productSize.id}
                productSize={productSize}
                onEdit={setEditingProductSize}
                onDelete={handleDeleteProductSize}
                showActions={isAuthenticated}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductSizes;


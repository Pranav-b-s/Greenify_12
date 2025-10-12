import React, { useState } from 'react';
import { Star, Filter, Search, ShoppingCart, Leaf, Award, Truck, Shield, Plus } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useProducts, useOrders } from '../hooks/useSupabaseData';

const GreenStore = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('sustainability');
  const [showOrderModal, setShowOrderModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);

  const { user } = useAuth();
  const { products, loading } = useProducts();
  const { orders, createOrder } = useOrders();

  const categories = [
    { id: 'all', name: 'All Products' },
    { id: 'energy', name: 'Energy' },
    { id: 'transport', name: 'Transport' },
    { id: 'home', name: 'Home & Garden' },
    { id: 'fashion', name: 'Fashion' },
    { id: 'food', name: 'Food & Drink' }
  ];

  const filteredProducts = products.filter(product => 
    selectedCategory === 'all' || product.category === selectedCategory
  );

  const getSustainabilityColor = (score) => {
    if (score >= 90) return 'text-green-600 bg-green-100';
    if (score >= 80) return 'text-yellow-600 bg-yellow-100';
    return 'text-orange-600 bg-orange-100';
  };

  const handlePurchase = async () => {
    if (!user || !selectedProduct) return;

    const totalAmount = selectedProduct.price * quantity;
    const { error } = await createOrder(selectedProduct.id, quantity, totalAmount);
    
    if (!error) {
      setShowOrderModal(false);
      setSelectedProduct(null);
      setQuantity(1);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Green Store</h1>
          <p className="text-gray-600">Discover sustainable products with verified environmental impact</p>
        </div>

        {/* Filters and Search */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search sustainable products..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>

            {/* Category Filter */}
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Filter className="h-5 w-5 text-gray-600" />
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent"
                >
                  {categories.map(category => (
                    <option key={category.id} value={category.id}>{category.name}</option>
                  ))}
                </select>
              </div>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                <option value="sustainability">Sustainability Score</option>
                <option value="price">Price: Low to High</option>
                <option value="rating">Customer Rating</option>
                <option value="discount">Group Buy Discount</option>
              </select>
            </div>
          </div>
        </div>

        {/* Group Buy Banner */}
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl p-6 text-white mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-bold mb-2">Group Buy Event Active!</h3>
              <p className="opacity-90">Join with others to unlock bigger discounts on sustainable products</p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold">Up to 30% OFF</div>
              <div className="text-sm opacity-90">Ends in 2 days</div>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading products...</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <div key={product.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow duration-300">
                {/* Product Image */}
                <div className="relative">
                  <img
                    src={product.image_url}
                    alt={product.name}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <div className={`px-2 py-1 rounded-full text-xs font-medium ${getSustainabilityColor(product.sustainability_score)}`}>
                      {product.sustainability_score}% Sustainable
                    </div>
                  </div>
                  {product.group_buy_discount > 0 && (
                    <div className="absolute top-4 right-4 bg-purple-600 text-white px-2 py-1 rounded-full text-xs font-medium">
                      -{product.group_buy_discount}% Group Buy
                    </div>
                  )}
                  {!product.in_stock && (
                    <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                      <span className="text-white font-medium">Out of Stock</span>
                    </div>
                  )}
                </div>

                {/* Product Info */}
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{product.name}</h3>
                  
                  {/* Features */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {product.features.slice(0, 2).map((feature, index) => (
                      <span key={index} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-full">
                        {feature}
                      </span>
                    ))}
                  </div>

                  {/* Carbon Offset */}
                  <div className="flex items-center mb-4 p-3 bg-green-50 rounded-lg">
                    <Leaf className="h-4 w-4 text-green-600 mr-2" />
                    <span className="text-sm text-green-800">{product.carbon_offset}</span>
                  </div>

                  {/* Price */}
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <span className="text-2xl font-bold text-gray-900">${product.price}</span>
                      {product.original_price > product.price && (
                        <span className="text-sm text-gray-500 line-through ml-2">${product.original_price}</span>
                      )}
                    </div>
                    <div className="flex items-center space-x-2">
                      <Award className="h-4 w-4 text-green-600" />
                      <span className="text-sm text-green-600 font-medium">+{Math.floor(product.price * 2)} pts</span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="space-y-2">
                    {user ? (
                      <button
                        disabled={!product.in_stock}
                        onClick={() => {
                          setSelectedProduct(product);
                          setShowOrderModal(true);
                        }}
                        className={`w-full flex items-center justify-center px-4 py-3 rounded-lg font-medium transition-colors ${
                          product.in_stock
                            ? 'bg-green-600 text-white hover:bg-green-700'
                            : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                        }`}
                      >
                        <ShoppingCart className="h-5 w-5 mr-2" />
                        {product.in_stock ? 'Add to Cart' : 'Out of Stock'}
                      </button>
                    ) : (
                      <button className="w-full bg-gray-400 text-white px-4 py-3 rounded-lg font-medium cursor-not-allowed">
                        Sign in to Purchase
                      </button>
                    )}
                    
                    {product.group_buy_discount > 0 && product.in_stock && (
                      <button className="w-full bg-purple-100 text-purple-700 px-4 py-2 rounded-lg font-medium hover:bg-purple-200 transition-colors">
                        Join Group Buy (-{product.group_buy_discount}%)
                      </button>
                    )}
                  </div>

                  {/* Trust Indicators */}
                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                    <div className="flex items-center text-xs text-gray-600">
                      <Shield className="h-4 w-4 mr-1" />
                      Verified Sustainable
                    </div>
                    <div className="flex items-center text-xs text-gray-600">
                      <Truck className="h-4 w-4 mr-1" />
                      Carbon Neutral Shipping
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Load More */}
        <div className="text-center mt-12">
          <button className="bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700 transition-colors font-medium">
            Load More Products
          </button>
        </div>

        {/* Order Modal */}
        {showOrderModal && selectedProduct && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl max-w-md w-full p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Purchase Product</h3>
              <div className="space-y-4 mb-6">
                <div className="flex items-center space-x-4">
                  <img
                    src={selectedProduct.image_url}
                    alt={selectedProduct.name}
                    className="w-16 h-16 rounded-lg object-cover"
                  />
                  <div>
                    <div className="font-medium text-gray-900">{selectedProduct.name}</div>
                    <div className="text-sm text-gray-600">${selectedProduct.price} each</div>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Quantity</label>
                  <input
                    type="number"
                    min="1"
                    value={quantity}
                    onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <div className="flex justify-between items-center">
                    <span className="font-medium">Total:</span>
                    <span className="text-xl font-bold text-green-600">
                      ${(selectedProduct.price * quantity).toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex space-x-3">
                <button
                  onClick={() => setShowOrderModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handlePurchase}
                  className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                >
                  Purchase
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default GreenStore;
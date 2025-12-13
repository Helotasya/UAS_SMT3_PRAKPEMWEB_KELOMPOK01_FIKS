import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, ShoppingCart, Plus, Minus, Trash2, Home, LogOut } from 'lucide-react';
import { cakeAPI, cartAPI } from '../api';

function UserDashboard({ user, cart, addToCart, updateCartQuantity, removeFromCart, logout, setCart }) {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('products');
  const [backendCart, setBackendCart] = useState([]);

  useEffect(() => {
    loadProducts();
    loadCart();
  }, []);

  const loadProducts = async () => {
    try {
      const response = await cakeAPI.getAll();
      if (response.success) {
        // Transform backend data to match frontend structure
        const transformedProducts = response.data.map(cake => ({
          id: cake.id,
          name: cake.name,
          price: parseInt(cake.price),
          image: cakeAPI.getImageUrl(cake.image),
          description: `Kue ${cake.name}`,
        }));
        setProducts(transformedProducts);
      }
    } catch (error) {
      console.error('Error loading products:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const loadCart = async () => {
    try {
      const response = await cartAPI.get();
      if (response.success) {
        // Transform backend cart to frontend structure
        const transformedCart = response.data.map(item => ({
          id: item.cart_item_id,
          cakeId: item.cake_id || item.id,
          name: item.name,
          price: parseInt(item.price),
          quantity: parseInt(item.quantity),
          image: cakeAPI.getImageUrl(item.image),
        }));
        setBackendCart(transformedCart);
        setCart(transformedCart);
      }
    } catch (error) {
      console.error('Error loading cart:', error);
    }
  };

  const handleAddToCart = async (product) => {
    try {
      const response = await cartAPI.add(product.id, 1);
      if (response.success) {
        // Reload cart from backend
        await loadCart();
      }
    } catch (error) {
      console.error('Error adding to cart:', error);
      alert('Gagal menambahkan ke keranjang');
    }
  };

  const handleUpdateQuantity = async (cartItemId, newQuantity) => {
    if (newQuantity <= 0) {
      handleRemoveFromCart(cartItemId);
      return;
    }

    try {
      const response = await cartAPI.update(cartItemId, newQuantity);
      if (response.success) {
        await loadCart();
      }
    } catch (error) {
      console.error('Error updating cart:', error);
      alert('Gagal mengupdate jumlah');
    }
  };

  const handleRemoveFromCart = async (cartItemId) => {
    try {
      const response = await cartAPI.delete(cartItemId);
      if (response.success) {
        await loadCart();
      }
    } catch (error) {
      console.error('Error removing from cart:', error);
      alert('Gagal menghapus item');
    }
  };

  const totalPrice = backendCart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalItems = backendCart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50">
      <nav className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-orange-600 rounded-lg flex items-center justify-center">
                <ShoppingBag className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-amber-900">KueKering.id</span>
            </div>
            <div className="flex items-center space-x-6">
              <Link to="/" className="text-amber-800 hover:text-amber-600 font-medium flex items-center gap-2">
                <Home className="w-5 h-5" />
                Home
              </Link>
              <span className="text-amber-900 font-medium">{user.name}</span>
              <button
                onClick={logout}
                className="text-amber-800 hover:text-amber-600 font-medium flex items-center gap-2"
              >
                <LogOut className="w-5 h-5" />
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-4 mb-6">
          <button
            onClick={() => setActiveTab('products')}
            className={`px-6 py-3 rounded-lg font-semibold transition ${
              activeTab === 'products'
                ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-lg'
                : 'bg-white text-amber-800 hover:bg-amber-50'
            }`}
          >
            Produk Kue
          </button>
          <button
            onClick={() => setActiveTab('cart')}
            className={`px-6 py-3 rounded-lg font-semibold transition relative ${
              activeTab === 'cart'
                ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-lg'
                : 'bg-white text-amber-800 hover:bg-amber-50'
            }`}
          >
            Keranjang
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </button>
        </div>

        {activeTab === 'products' && (
          <div>
            <h2 className="text-3xl font-bold text-amber-900 mb-6">Katalog Produk</h2>
            {isLoading ? (
              <div className="text-center py-12">
                <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600"></div>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((product) => (
                  <div
                    key={product.id}
                    className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition overflow-hidden"
                  >
                    <img
                      src={product.image || 'https://via.placeholder.com/400x300?text=No+Image'}
                      alt={product.name}
                      className="w-full h-48 object-cover"
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/400x300?text=No+Image';
                      }}
                    />
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-amber-900 mb-2">{product.name}</h3>
                      <p className="text-amber-700 mb-4">{product.description}</p>
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-2xl font-bold text-amber-900">
                          Rp {product.price.toLocaleString()}
                        </span>
                      </div>
                      <button
                        onClick={() => handleAddToCart(product)}
                        className="w-full bg-gradient-to-r from-amber-500 to-orange-600 text-white py-3 rounded-lg font-semibold hover:shadow-lg transition transform hover:scale-105"
                      >
                        Tambah ke Keranjang
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'cart' && (
          <div>
            <h2 className="text-3xl font-bold text-amber-900 mb-6">Keranjang Belanja</h2>
            {backendCart.length === 0 ? (
              <div className="bg-white rounded-2xl shadow-sm p-12 text-center">
                <ShoppingCart className="w-16 h-16 text-amber-300 mx-auto mb-4" />
                <p className="text-xl text-amber-700 mb-4">Keranjang Anda masih kosong</p>
                <button
                  onClick={() => setActiveTab('products')}
                  className="bg-gradient-to-r from-amber-500 to-orange-600 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition"
                >
                  Mulai Belanja
                </button>
              </div>
            ) : (
              <div className="grid lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-4">
                  {backendCart.map((item) => (
                    <div
                      key={item.id}
                      className="bg-white rounded-xl shadow-sm p-6 flex gap-4"
                    >
                      <img
                        src={item.image || 'https://via.placeholder.com/100?text=No+Image'}
                        alt={item.name}
                        className="w-24 h-24 object-cover rounded-lg"
                        onError={(e) => {
                          e.target.src = 'https://via.placeholder.com/100?text=No+Image';
                        }}
                      />
                      <div className="flex-1">
                        <h3 className="text-lg font-bold text-amber-900 mb-1">{item.name}</h3>
                        <p className="text-amber-700 mb-3">Rp {item.price.toLocaleString()}</p>
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                            className="w-8 h-8 bg-amber-100 text-amber-800 rounded-lg hover:bg-amber-200 transition flex items-center justify-center"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="w-12 text-center font-semibold text-amber-900">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                            className="w-8 h-8 bg-amber-100 text-amber-800 rounded-lg hover:bg-amber-200 transition flex items-center justify-center"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleRemoveFromCart(item.id)}
                            className="ml-auto text-red-500 hover:text-red-700 transition"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xl font-bold text-amber-900">
                          Rp {(item.price * item.quantity).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="lg:col-span-1">
                  <div className="bg-white rounded-xl shadow-sm p-6 sticky top-24">
                    <h3 className="text-xl font-bold text-amber-900 mb-4">Ringkasan Pesanan</h3>
                    <div className="space-y-3 mb-6">
                      <div className="flex justify-between text-amber-800">
                        <span>Total Item</span>
                        <span className="font-semibold">{totalItems}</span>
                      </div>
                      <div className="flex justify-between text-amber-800">
                        <span>Subtotal</span>
                        <span className="font-semibold">Rp {totalPrice.toLocaleString()}</span>
                      </div>
                      <div className="border-t border-amber-200 pt-3">
                        <div className="flex justify-between text-lg font-bold text-amber-900">
                          <span>Total</span>
                          <span>Rp {totalPrice.toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                    <Link
                      to="/checkout"
                      className="block w-full bg-gradient-to-r from-amber-500 to-orange-600 text-white py-3 rounded-lg font-semibold text-center hover:shadow-lg transition transform hover:scale-105"
                    >
                      Checkout
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default UserDashboard;

import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Home, CheckCircle } from 'lucide-react';
import { orderAPI, cartAPI } from '../api';

function Checkout({ user, cart, clearCart, logout }) {
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(true);
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [orderId, setOrderId] = useState(null);
  const [error, setError] = useState('');
  const [backendCart, setBackendCart] = useState([]);
  const hasCheckedOut = useRef(false); // Prevent double checkout

  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  // Load cart from backend first, then checkout
  useEffect(() => {
    // Prevent double execution in React StrictMode
    if (!hasCheckedOut.current) {
      hasCheckedOut.current = true;
      loadAndCheckout();
    }
  }, []);

  const loadAndCheckout = async () => {
    try {
      // Load cart from backend first
      const cartResponse = await cartAPI.get();
      console.log('Cart from backend:', cartResponse);
      
      if (cartResponse.success && cartResponse.data && cartResponse.data.length > 0) {
        setBackendCart(cartResponse.data);
        // Now proceed with checkout
        await handleCheckout();
      } else {
        setError('Keranjang kosong. Silakan tambahkan produk terlebih dahulu.');
        setIsProcessing(false);
        setTimeout(() => navigate('/dashboard'), 2000);
      }
    } catch (error) {
      console.error('Error loading cart:', error);
      setError('Gagal memuat keranjang');
      setIsProcessing(false);
    }
  };

  const handleCheckout = async () => {
    try {
      const response = await orderAPI.checkout();
      console.log('Checkout response:', response);
      
      if (response.success) {
        // Handle different response structures
        const orderId = response.data?.order_id || response.order_id || null;
        setOrderId(orderId);
        setOrderSuccess(true);
        
        setTimeout(() => {
          clearCart();
          navigate('/dashboard');
        }, 3000);
      } else {
        setError(response.message || 'Gagal membuat pesanan');
      }
    } catch (error) {
      console.error('Checkout error:', error);
      setError(error.response?.data?.message || 'Terjadi kesalahan saat checkout');
    } finally {
      setIsProcessing(false);
    }
  };

  if (isProcessing) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center">
          <div className="inline-block animate-spin rounded-full h-16 w-16 border-b-4 border-amber-600 mb-6"></div>
          <h2 className="text-2xl font-bold text-amber-900 mb-2">Memproses Pesanan...</h2>
          <p className="text-amber-700">Mohon tunggu sebentar</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center">
          <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <span className="text-4xl">❌</span>
          </div>
          <h2 className="text-3xl font-bold text-amber-900 mb-4">Checkout Gagal</h2>
          <p className="text-red-600 mb-6">{error}</p>
          <Link
            to="/dashboard"
            className="inline-block bg-gradient-to-r from-amber-500 to-orange-600 text-white px-8 py-3 rounded-lg font-semibold hover:shadow-lg transition"
          >
            Kembali ke Dashboard
          </Link>
        </div>
      </div>
    );
  }

  if (orderSuccess) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-12 h-12 text-green-600" />
          </div>
          <h2 className="text-3xl font-bold text-amber-900 mb-4">Pesanan Berhasil!</h2>
          {orderId && (
            <div className="bg-amber-50 rounded-lg p-4 mb-4">
              <p className="text-sm text-amber-700 mb-1">Order ID</p>
              <p className="text-2xl font-bold text-amber-900">#{orderId}</p>
            </div>
          )}
          <div className="bg-gradient-to-r from-amber-500 to-orange-600 rounded-lg p-4 mb-6">
            <p className="text-white font-semibold mb-1">Total Pembayaran</p>
            <p className="text-3xl font-bold text-white">Rp {totalPrice.toLocaleString()}</p>
          </div>
          <p className="text-amber-700 mb-6">
            Terima kasih telah berbelanja! Pesanan Anda sedang diproses.
          </p>
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-amber-600 mb-2"></div>
          <p className="text-sm text-amber-600">Mengalihkan ke dashboard...</p>
        </div>
      </div>
    );
  }

  return null;
}

export default Checkout;

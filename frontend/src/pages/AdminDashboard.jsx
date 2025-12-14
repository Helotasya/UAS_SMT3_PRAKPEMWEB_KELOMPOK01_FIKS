import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Home, LogOut, Plus, Edit2, Trash2, Save, X, Package, Receipt, Upload, Download } from 'lucide-react';
import { cakeAPI, orderAPI } from '../api';

function AdminDashboard({ user, logout }) {
  const [activeTab, setActiveTab] = useState('products');
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [editingProduct, setEditingProduct] = useState(null);
  const [isAddingProduct, setIsAddingProduct] = useState(false);
  const [imageFile, setImageFile] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    price: '',
  });

  useEffect(() => {
    if (activeTab === 'products') {
      loadProducts();
    } else if (activeTab === 'orders') {
      loadOrders();
    }
  }, [activeTab]);

  const loadProducts = async () => {
    setIsLoading(true);
    try {
      const response = await cakeAPI.getAll();
      if (response.success) {
        const transformedProducts = response.data.map(cake => ({
          id: cake.id,
          name: cake.name,
          price: parseInt(cake.price),
          image: cakeAPI.getImageUrl(cake.image),
          imageName: cake.image,
        }));
        setProducts(transformedProducts);
      }
    } catch (error) {
      console.error('Error loading products:', error);
      alert('Gagal memuat produk');
    } finally {
      setIsLoading(false);
    }
  };

  const loadOrders = async () => {
    setIsLoading(true);
    try {
      const response = await orderAPI.getAllOrders();
      if (response.success) {
        setOrders(response.data);
      }
    } catch (error) {
      console.error('Error loading orders:', error);
      alert('Gagal memuat riwayat order');
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleImageChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setImageFile(e.target.files[0]);
    }
  };

  const handleAddProduct = () => {
    setIsAddingProduct(true);
    setFormData({
      name: '',
      price: '',
    });
    setImageFile(null);
  };

  const handleEditProduct = (product) => {
    setEditingProduct(product.id);
    setFormData({
      name: product.name,
      price: product.price.toString(),
    });
    setImageFile(null);
  };

  const handleSaveProduct = async () => {
    if (!formData.name || !formData.price) {
      alert('Nama dan harga wajib diisi');
      return;
    }

    try {
      if (isAddingProduct) {
        if (!imageFile) {
          alert('Gambar wajib diupload untuk produk baru');
          return;
        }
        
        const response = await cakeAPI.create(
          formData.name,
          parseInt(formData.price),
          imageFile
        );
        
        if (response.success) {
          alert('Produk berhasil ditambahkan');
          setIsAddingProduct(false);
          loadProducts();
        } else {
          alert('Gagal menambahkan produk: ' + (response.message || ''));
        }
      } else {
        const response = await cakeAPI.update(
          editingProduct,
          formData.name,
          parseInt(formData.price),
          imageFile
        );
        
        if (response.success) {
          alert('Produk berhasil diupdate');
          setEditingProduct(null);
          loadProducts();
        } else {
          alert('Gagal mengupdate produk: ' + (response.message || ''));
        }
      }
      
      setFormData({ name: '', price: '' });
      setImageFile(null);
    } catch (error) {
      console.error('Error saving product:', error);
      alert('Terjadi kesalahan saat menyimpan produk');
    }
  };

  const handleCancelEdit = () => {
    setEditingProduct(null);
    setIsAddingProduct(false);
    setFormData({ name: '', price: '' });
    setImageFile(null);
  };

  const handleDeleteProduct = async (id) => {
    if (!confirm('Apakah Anda yakin ingin menghapus produk ini?')) {
      return;
    }

    try {
      const response = await cakeAPI.delete(id);
      if (response.success) {
        alert('Produk berhasil dihapus');
        loadProducts();
      } else {
        alert('Gagal menghapus produk: ' + (response.message || ''));
      }
    } catch (error) {
      console.error('Error deleting product:', error);
      alert('Terjadi kesalahan saat menghapus produk');
    }
  };

  const handleDownloadProductImage = async (product) => {
    try {
      // Create canvas
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      
      // Load image
      const img = new Image();
      img.crossOrigin = 'anonymous';
      
      img.onload = () => {
        // Set canvas size to image size
        canvas.width = img.width;
        canvas.height = img.height;
        
        // Draw image
        ctx.drawImage(img, 0, 0);
        
        // Add gradient overlay at bottom for text readability
        const gradient = ctx.createLinearGradient(0, canvas.height - 150, 0, canvas.height);
        gradient.addColorStop(0, 'rgba(0, 0, 0, 0)');
        gradient.addColorStop(1, 'rgba(0, 0, 0, 0.8)');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, canvas.height - 150, canvas.width, 150);
        
        // Set text properties
        ctx.fillStyle = 'white';
        ctx.textAlign = 'left';
        
        // Draw product name
        ctx.font = 'bold 32px Arial';
        ctx.fillText(product.name, 30, canvas.height - 80);
        
        // Draw price
        ctx.font = '28px Arial';
        ctx.fillText(`Rp ${product.price.toLocaleString()}`, 30, canvas.height - 40);
        
        // Convert canvas to blob and download
        canvas.toBlob((blob) => {
          const url = URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.href = url;
          link.download = `${product.name.replace(/\s+/g, '-').toLowerCase()}.png`;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          URL.revokeObjectURL(url);
        }, 'image/png');
      };
      
      img.onerror = () => {
        alert('Gagal memuat gambar produk');
      };
      
      img.src = product.image || 'https://via.placeholder.com/400x300?text=No+Image';
    } catch (error) {
      console.error('Error downloading product image:', error);
      alert('Terjadi kesalahan saat mendownload gambar');
    }
  };

  const getStatusBadge = (status) => {
    const statusMap = {
      'pending': { label: 'Pending', class: 'bg-yellow-100 text-yellow-800' },
      'paid': { label: 'Dibayar', class: 'bg-green-100 text-green-800' },
      'cancelled': { label: 'Dibatalkan', class: 'bg-red-100 text-red-800' },
    };
    
    const statusInfo = statusMap[status] || { label: status, class: 'bg-gray-100 text-gray-800' };
    return statusInfo;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50">
      <nav className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-orange-600 rounded-lg flex items-center justify-center">
                <ShoppingBag className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-amber-900">Dapur Sahda</span>
              <span className="px-3 py-1 bg-gradient-to-r from-amber-500 to-orange-600 text-white text-sm font-semibold rounded-full">
                Admin
              </span>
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
            className={`px-6 py-3 rounded-lg font-semibold transition flex items-center gap-2 ${
              activeTab === 'products'
                ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-lg'
                : 'bg-white text-amber-800 hover:bg-amber-50'
            }`}
          >
            <Package className="w-5 h-5" />
            Kelola Produk
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className={`px-6 py-3 rounded-lg font-semibold transition flex items-center gap-2 ${
              activeTab === 'orders'
                ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-lg'
                : 'bg-white text-amber-800 hover:bg-amber-50'
            }`}
          >
            <Receipt className="w-5 h-5" />
            Riwayat Order
          </button>
        </div>

        {activeTab === 'products' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-3xl font-bold text-amber-900">Kelola Produk</h2>
              {!isAddingProduct && !editingProduct && (
                <button
                  onClick={handleAddProduct}
                  className="bg-gradient-to-r from-amber-500 to-orange-600 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition flex items-center gap-2"
                >
                  <Plus className="w-5 h-5" />
                  Tambah Produk
                </button>
              )}
            </div>

            {isLoading ? (
              <div className="text-center py-12">
                <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600"></div>
              </div>
            ) : (
              <>
                {(isAddingProduct || editingProduct) && (
                  <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
                    <h3 className="text-xl font-bold text-amber-900 mb-4">
                      {isAddingProduct ? 'Tambah Produk Baru' : 'Edit Produk'}
                    </h3>
                    <div className="grid md:grid-cols-2 gap-4 mb-4">
                      <div>
                        <label className="block text-sm font-medium text-amber-900 mb-2">
                          Nama Produk
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border-2 border-amber-200 rounded-lg focus:border-amber-500 focus:outline-none transition"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-amber-900 mb-2">
                          Harga (Rp)
                        </label>
                        <input
                          type="number"
                          name="price"
                          value={formData.price}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border-2 border-amber-200 rounded-lg focus:border-amber-500 focus:outline-none transition"
                          required
                        />
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-amber-900 mb-2">
                          Upload Gambar {isAddingProduct && '(Wajib)'}
                        </label>
                        <div className="flex items-center gap-4">
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleImageChange}
                            className="w-full px-4 py-3 border-2 border-amber-200 rounded-lg focus:border-amber-500 focus:outline-none transition"
                          />
                          {imageFile && (
                            <span className="text-sm text-green-600 flex items-center gap-2">
                              <Upload className="w-4 h-4" />
                              {imageFile.name}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <button
                        onClick={handleSaveProduct}
                        className="bg-gradient-to-r from-amber-500 to-orange-600 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition flex items-center gap-2"
                      >
                        <Save className="w-5 h-5" />
                        Simpan
                      </button>
                      <button
                        onClick={handleCancelEdit}
                        className="bg-gray-200 text-gray-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-300 transition flex items-center gap-2"
                      >
                        <X className="w-5 h-5" />
                        Batal
                      </button>
                    </div>
                  </div>
                )}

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
                        <div className="flex items-center justify-between mb-4">
                          <span className="text-xl font-bold text-amber-900">
                            Rp {product.price.toLocaleString()}
                          </span>
                        </div>
                        <div className="flex flex-col gap-2">
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleEditProduct(product)}
                              className="flex-1 bg-amber-100 text-amber-800 py-2 rounded-lg font-semibold hover:bg-amber-200 transition flex items-center justify-center gap-2"
                            >
                              <Edit2 className="w-4 h-4" />
                              Edit
                            </button>
                            <button
                              onClick={() => handleDeleteProduct(product.id)}
                              className="flex-1 bg-red-100 text-red-800 py-2 rounded-lg font-semibold hover:bg-red-200 transition flex items-center justify-center gap-2"
                            >
                              <Trash2 className="w-4 h-4" />
                              Hapus
                            </button>
                          </div>
                          <button
                            onClick={() => handleDownloadProductImage(product)}
                            className="w-full bg-blue-100 text-blue-800 py-2 rounded-lg font-semibold hover:bg-blue-200 transition flex items-center justify-center gap-2"
                          >
                            <Download className="w-4 h-4" />
                            Download Gambar
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        )}

        {activeTab === 'orders' && (
          <div>
            <h2 className="text-3xl font-bold text-amber-900 mb-6">Riwayat Order</h2>
            {isLoading ? (
              <div className="text-center py-12">
                <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600"></div>
              </div>
            ) : orders.length === 0 ? (
              <div className="bg-white rounded-2xl shadow-sm p-12 text-center">
                <Receipt className="w-16 h-16 text-amber-300 mx-auto mb-4" />
                <p className="text-xl text-amber-700">Belum ada order</p>
              </div>
            ) : (
              <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gradient-to-r from-amber-500 to-orange-600 text-white">
                      <tr>
                        <th className="px-6 py-4 text-left font-semibold">Order ID</th>
                        <th className="px-6 py-4 text-left font-semibold">Username</th>
                        <th className="px-6 py-4 text-left font-semibold">Total</th>
                        <th className="px-6 py-4 text-left font-semibold">Status</th>
                        <th className="px-6 py-4 text-left font-semibold">Tanggal</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-amber-100">
                      {orders.map((order) => {
                        const statusInfo = getStatusBadge(order.status);
                        return (
                          <tr key={order.id} className="hover:bg-amber-50 transition">
                            <td className="px-6 py-4 font-semibold text-amber-900">
                              #{order.id}
                            </td>
                            <td className="px-6 py-4 text-amber-800">
                              {order.username}
                            </td>
                            <td className="px-6 py-4 font-semibold text-amber-900">
                              Rp {parseInt(order.total_price).toLocaleString()}
                            </td>
                            <td className="px-6 py-4">
                              <span className={`px-3 py-1 rounded-full text-sm font-medium ${statusInfo.class}`}>
                                {statusInfo.label}
                              </span>
                            </td>
                            <td className="px-6 py-4 text-amber-800">
                              {new Date(order.created_at).toLocaleDateString('id-ID')}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminDashboard;

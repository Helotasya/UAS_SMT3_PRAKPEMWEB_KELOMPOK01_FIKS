import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Award, Truck, Heart, User, ShoppingCart } from 'lucide-react';
import { cakeAPI } from '../api';

function HomePage({ user, cart, logout }) {
  const [featuredCakes, setFeaturedCakes] = useState([]);
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    loadFeaturedCakes();
  }, []);

  const loadFeaturedCakes = async () => {
    try {
      const response = await cakeAPI.getAll();
      if (response.success) {
        // Get first 6 cakes as featured
        const featured = response.data.slice(0, 6).map(cake => ({
          id: cake.id,
          name: cake.name,
          price: parseInt(cake.price),
          image: cakeAPI.getImageUrl(cake.image),
        }));
        setFeaturedCakes(featured);
      }
    } catch (error) {
      console.error('Error loading featured cakes:', error);
    }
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
              <span className="text-2xl font-bold text-amber-900">KueKering.id</span>
            </div>
            <div className="flex items-center space-x-6">
              {user ? (
                <>
                  <Link
                    to={user.role === 'admin' ? '/admin' : '/dashboard'}
                    className="text-amber-800 hover:text-amber-600 font-medium transition"
                  >
                    Dashboard
                  </Link>
                  {user.role === 'user' && (
                    <Link to="/dashboard" className="relative">
                      <ShoppingCart className="w-6 h-6 text-amber-800 hover:text-amber-600" />
                      {cartItemCount > 0 && (
                        <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                          {cartItemCount}
                        </span>
                      )}
                    </Link>
                  )}
                  <button
                    onClick={logout}
                    className="text-amber-800 hover:text-amber-600 font-medium transition"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <Link
                  to="/login"
                  className="bg-gradient-to-r from-amber-500 to-orange-600 text-white px-6 py-2 rounded-full font-medium hover:shadow-lg transition transform hover:scale-105"
                >
                  Login/Register
                </Link>
              )}
            </div>
          </div>
        </div>
      </nav>

      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-amber-900 mb-6 leading-tight">
              Kue Kering Berkualitas
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-orange-600">
                Untuk Setiap Momen
              </span>
            </h1>
            <p className="text-xl text-amber-800 mb-8 max-w-2xl mx-auto leading-relaxed">
              Dibuat dengan bahan pilihan dan resep tradisional, menghadirkan kelezatan otentik untuk keluarga Indonesia
            </p>
            <div className="flex gap-4 justify-center">
              <Link
                to={user ? (user.role === 'admin' ? '/admin' : '/dashboard') : '/login'}
                className="bg-gradient-to-r from-amber-500 to-orange-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:shadow-xl transition transform hover:scale-105"
              >
                Belanja Sekarang
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-8 rounded-2xl bg-white shadow-sm hover:shadow-md transition">
              <div className="w-16 h-16 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-amber-900 mb-2">Kualitas Premium</h3>
              <p className="text-amber-700">Bahan pilihan berkualitas tinggi dan proses produksi higienis</p>
            </div>

            <div className="text-center p-8 rounded-2xl bg-white shadow-sm hover:shadow-md transition">
              <div className="w-16 h-16 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-amber-900 mb-2">Pengiriman Cepat</h3>
              <p className="text-amber-700">Dikirim dengan kemasan aman dan tiba dalam kondisi sempurna</p>
            </div>

            <div className="text-center p-8 rounded-2xl bg-white shadow-sm hover:shadow-md transition">
              <div className="w-16 h-16 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-amber-900 mb-2">Dibuat dengan Cinta</h3>
              <p className="text-amber-700">Setiap kue dibuat dengan perhatian detail dan kasih sayang</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-amber-900 mb-4">Produk Unggulan</h2>
            <p className="text-lg text-amber-800 max-w-3xl mx-auto leading-relaxed">
              Pilihan kue kering terbaik kami yang paling disukai pelanggan
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {featuredCakes.map((cake) => (
              <div
                key={cake.id}
                className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition overflow-hidden"
              >
                <img
                  src={cake.image || 'https://via.placeholder.com/400x300?text=No+Image'}
                  alt={cake.name}
                  className="w-full h-56 object-cover"
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/400x300?text=No+Image';
                  }}
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-amber-900 mb-2">{cake.name}</h3>
                  <p className="text-2xl font-bold text-amber-900 mb-4">
                    Rp {cake.price.toLocaleString()}
                  </p>
                  <Link
                    to={user ? (user.role === 'admin' ? '/admin' : '/dashboard') : '/login'}
                    className="block w-full bg-gradient-to-r from-amber-500 to-orange-600 text-white py-3 rounded-lg font-semibold text-center hover:shadow-lg transition transform hover:scale-105"
                  >
                    {user ? 'Lihat Detail' : 'Login untuk Beli'}
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link
              to={user ? (user.role === 'admin' ? '/admin' : '/dashboard') : '/login'}
              className="inline-block bg-gradient-to-r from-amber-500 to-orange-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:shadow-xl transition transform hover:scale-105"
            >
              Lihat Semua Produk
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-amber-900 mb-4">Tentang Kami</h2>
            <p className="text-lg text-amber-800 max-w-3xl mx-auto leading-relaxed">
              KueKering.id adalah produsen kue kering terpercaya yang telah melayani ribuan keluarga Indonesia.
              Kami berkomitmen menghadirkan kue kering berkualitas dengan cita rasa tradisional yang autentik
              dan kemasan modern yang menarik.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="bg-gradient-to-br from-amber-400 to-orange-500 rounded-2xl p-12 text-white">
              <h3 className="text-3xl font-bold mb-6">Mengapa Memilih Kami?</h3>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <span className="text-2xl mr-3">✓</span>
                  <span className="text-lg">Resep turun-temurun yang sudah teruji</span>
                </li>
                <li className="flex items-start">
                  <span className="text-2xl mr-3">✓</span>
                  <span className="text-lg">Bahan baku segar dan berkualitas</span>
                </li>
                <li className="flex items-start">
                  <span className="text-2xl mr-3">✓</span>
                  <span className="text-lg">Proses produksi higienis dan modern</span>
                </li>
                <li className="flex items-start">
                  <span className="text-2xl mr-3">✓</span>
                  <span className="text-lg">Kemasan menarik dan tahan lama</span>
                </li>
              </ul>
            </div>

            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h4 className="text-2xl font-bold text-amber-900 mb-2">10+ Tahun</h4>
                <p className="text-amber-700">Pengalaman di industri kue kering</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h4 className="text-2xl font-bold text-amber-900 mb-2">50+ Varian</h4>
                <p className="text-amber-700">Pilihan kue kering yang beragam</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h4 className="text-2xl font-bold text-amber-900 mb-2">1000+ Pelanggan</h4>
                <p className="text-amber-700">Pelanggan setia yang puas</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-amber-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-orange-500 rounded-lg flex items-center justify-center">
                  <ShoppingBag className="w-6 h-6 text-white" />
                </div>
                <span className="text-2xl font-bold">KueKering.id</span>
              </div>
              <p className="text-amber-200">
                Menghadirkan kue kering berkualitas untuk setiap momen spesial Anda
              </p>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-4">Kontak</h4>
              <p className="text-amber-200 mb-2">Email: info@kuekering.id</p>
              <p className="text-amber-200 mb-2">Telepon: (021) 1234-5678</p>
              <p className="text-amber-200">WhatsApp: +62 812-3456-7890</p>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-4">Jam Operasional</h4>
              <p className="text-amber-200 mb-2">Senin - Jumat: 08.00 - 17.00</p>
              <p className="text-amber-200 mb-2">Sabtu: 08.00 - 14.00</p>
              <p className="text-amber-200">Minggu: Tutup</p>
            </div>
          </div>
          <div className="border-t border-amber-800 mt-8 pt-8 text-center text-amber-200">
            <p>&copy; 2024 KueKering.id. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default HomePage;

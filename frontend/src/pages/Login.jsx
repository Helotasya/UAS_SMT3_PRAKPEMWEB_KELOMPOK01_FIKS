import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, LogIn, UserPlus } from 'lucide-react';
import { authAPI } from '../api';

function Login({ onLogin }) {
  const [isRegisterMode, setIsRegisterMode] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    setSuccessMessage('');

    // Validation for register mode
    if (isRegisterMode) {
      if (password !== confirmPassword) {
        setError('Password dan konfirmasi password tidak sama');
        setIsLoading(false);
        return;
      }
      if (password.length < 6) {
        setError('Password minimal 6 karakter');
        setIsLoading(false);
        return;
      }
    }

    try {
      if (isRegisterMode) {
        // Register
        const response = await authAPI.register(username, password);
        
        if (response.success) {
          setSuccessMessage('Registrasi berhasil! Silakan login.');
          setIsRegisterMode(false);
          setPassword('');
          setConfirmPassword('');
        } else {
          setError(response.message || 'Registrasi gagal');
        }
      } else {
        // Login
        const response = await authAPI.login(username, password);
        
        if (response.success) {
          const userData = response.data.user;
          onLogin({
            id: userData.id,
            username: userData.username,
            role: userData.role,
            name: userData.username,
          });
        } else {
          setError(response.message || 'Login gagal');
        }
      }
    } catch (err) {
      console.error('Auth error:', err);
      setError('Terjadi kesalahan. Pastikan backend API berjalan.');
    } finally {
      setIsLoading(false);
    }
  };

  const toggleMode = () => {
    setIsRegisterMode(!isRegisterMode);
    setError('');
    setSuccessMessage('');
    setPassword('');
    setConfirmPassword('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl mb-4">
            <ShoppingBag className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-amber-900 mb-2">Dapur Sahda</h1>
          <p className="text-amber-700">
            {isRegisterMode ? 'Buat akun baru' : 'Masuk ke akun Anda'}
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          {/* Toggle Buttons */}
          <div className="flex gap-2 mb-6 bg-amber-50 p-1 rounded-lg">
            <button
              type="button"
              onClick={() => !isRegisterMode || toggleMode()}
              className={`flex-1 py-2 px-4 rounded-md font-semibold transition flex items-center justify-center gap-2 ${
                !isRegisterMode
                  ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-md'
                  : 'text-amber-700 hover:text-amber-900'
              }`}
            >
              <LogIn className="w-4 h-4" />
              Login
            </button>
            <button
              type="button"
              onClick={() => isRegisterMode || toggleMode()}
              className={`flex-1 py-2 px-4 rounded-md font-semibold transition flex items-center justify-center gap-2 ${
                isRegisterMode
                  ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-md'
                  : 'text-amber-700 hover:text-amber-900'
              }`}
            >
              <UserPlus className="w-4 h-4" />
              Register
            </button>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-600 text-sm">{error}</p>
            </div>
          )}

          {successMessage && (
            <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg">
              <p className="text-green-600 text-sm">{successMessage}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-amber-900 mb-2">
                Username
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-3 border-2 border-amber-200 rounded-lg focus:border-amber-500 focus:outline-none transition"
                required
                autoComplete="username"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-amber-900 mb-2">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border-2 border-amber-200 rounded-lg focus:border-amber-500 focus:outline-none transition"
                required
                autoComplete={isRegisterMode ? 'new-password' : 'current-password'}
              />
            </div>

            {isRegisterMode && (
              <div>
                <label className="block text-sm font-medium text-amber-900 mb-2">
                  Konfirmasi Password
                </label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-amber-200 rounded-lg focus:border-amber-500 focus:outline-none transition"
                  required
                  autoComplete="new-password"
                />
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-amber-500 to-orange-600 text-white py-3 rounded-lg font-semibold hover:shadow-lg transition transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  {isRegisterMode ? 'Mendaftar...' : 'Masuk...'}
                </>
              ) : (
                <>
                  {isRegisterMode ? (
                    <>
                      <UserPlus className="w-5 h-5" />
                      Daftar
                    </>
                  ) : (
                    <>
                      <LogIn className="w-5 h-5" />
                      Masuk
                    </>
                  )}
                </>
              )}
            </button>
          </form>

          {!isRegisterMode && (
            <div className="mt-6 p-4 bg-amber-50 rounded-lg">
              <p className="text-sm text-amber-800 font-medium mb-2">Demo Credentials:</p>
              <p className="text-xs text-amber-700">Admin: superadmin / admin123</p>
              <p className="text-xs text-amber-700">User: demouser / user123</p>
            </div>
          )}
        </div>

        <div className="text-center mt-6">
          <Link
            to="/"
            className="text-amber-700 hover:text-amber-900 font-medium transition"
          >
            ← Kembali ke Home
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Login;

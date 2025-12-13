# KueKering.id - Setup dan Penggunaan

## Deskripsi
Aplikasi toko kue kering dengan frontend React dan backend PHP. Aplikasi ini sudah terintegrasi penuh dengan backend API untuk autentikasi, manajemen produk, keranjang belanja, dan checkout.

## Prerequisites
- Node.js (v16 atau lebih baru)
- PHP 7.4+ dengan MySQL
- XAMPP/WAMP atau PHP built-in server
- MySQL Database

## Setup Backend

### 1. Setup Database
```bash
# Buat database baru
CREATE DATABASE `db-uas-kel-1`;

# Import file SQL
# Gunakan phpMyAdmin atau command line:
mysql -u root -p db-uas-kel-1 < backend/db_tasya.sql
```

### 2. Konfigurasi Database
Edit file `backend/config/db.php` jika perlu menyesuaikan kredensial database:
```php
$host = "localhost";
$user = "root";
$pass = "";  // Sesuaikan dengan password MySQL Anda
$dbname = "db-uas-kel-1";
```

### 3. Jalankan Backend Server
```bash
# Masuk ke folder backend
cd backend

# Jalankan PHP built-in server
php -S localhost:8000

# Atau gunakan XAMPP/WAMP dan akses via:
# http://localhost/mvp-project/backend
```

**PENTING**: Jika menggunakan XAMPP/WAMP, update URL di `frontend/src/api.js`:
```javascript
const API_BASE_URL = 'http://localhost/mvp-project/backend';
```

## Setup Frontend

### 1. Install Dependencies
```bash
cd frontend
npm install
```

### 2. Konfigurasi API URL
Edit `frontend/src/api.js` dan sesuaikan `API_BASE_URL` dengan URL backend Anda:
```javascript
const API_BASE_URL = 'http://localhost:8000';  // Untuk PHP built-in server
// ATAU
const API_BASE_URL = 'http://localhost/mvp-project/backend';  // Untuk XAMPP/WAMP
```

### 3. Jalankan Frontend
```bash
npm run dev
```

Frontend akan berjalan di `http://localhost:5173`

## Akun Demo

### Admin
- Username: `admin`
- Password: `admin123`

### User
- Username: `user1`
- Password: `user123`

## Fitur yang Sudah Terintegrasi

### ✅ Authentication
- Login dengan session berbasis cookie
- Logout dengan clear session
- Auto-check session saat reload halaman

### ✅ Product Management (User)
- Fetch produk dari database
- Display gambar dari folder `backend/uploads/`
- Tampil di HomePage dan UserDashboard

### ✅ Cart Management
- Add to cart → sync ke database
- Update quantity → update di database
- Remove item → delete dari database
- Cart persist via session

### ✅ Checkout
- Create order dari cart
- Clear cart setelah checkout berhasil
- Display order ID

### ⏳ Admin Dashboard (Belum Terintegrasi)
- CRUD Cakes
- User Management
- View All Orders

## Struktur File Penting

```
mvp-project/
├── backend/
│   ├── auth/          # Login, logout, register
│   ├── cake/          # CRUD kue
│   ├── cart/          # Manajemen keranjang
│   ├── order/         # Checkout & order history
│   ├── uploads/       # Gambar produk
│   └── config/        # Database config
├── frontend/
│   ├── src/
│   │   ├── api.js           # API service layer
│   │   ├── App.jsx          # Main app dengan routing
│   │   └── pages/
│   │       ├── HomePage.jsx      # Landing page + featured products
│   │       ├── Login.jsx         # Login page
│   │       ├── UserDashboard.jsx # User dashboard + cart
│   │       ├── Checkout.jsx      # Checkout page
│   │       └── AdminDashboard.jsx # Admin dashboard
│   └── package.json
```

## Troubleshooting

### CORS Error
Jika mengalami CORS error, pastikan backend sudah mengirim header yang benar. File `backend/config/header.php` sudah dikonfigurasi untuk mengizinkan `localhost:5173`.

### Session Tidak Persist
Pastikan:
1. Cookie `PHPSESSID` terkirim dengan benar
2. `withCredentials: true` di axios config
3. Backend mengirim header `Access-Control-Allow-Credentials: true`

### Gambar Tidak Muncul
Pastikan:
1. Folder `backend/uploads/` memiliki file gambar
2. URL di `api.js` sudah benar
3. File gambar sesuai dengan nama di database

### Database Connection Error
Pastikan:
1. MySQL service berjalan
2. Database `db-uas-kel-1` sudah dibuat
3. Kredensial di `config/db.php` benar

## Testing

### Manual Testing Steps
1. **Test Login**: Login dengan admin dan user1
2. **Test Products**: Lihat produk di homepage dan dashboard
3. **Test Cart**: Add, update, remove items
4. **Test Checkout**: Buat order dan cek apakah berhasil
5. **Test Session**: Refresh halaman, pastikan tetap login

## Next Steps
- Integrasikan Admin Dashboard dengan backend
- Tambahkan order history untuk user
- Implementasi upload gambar untuk admin

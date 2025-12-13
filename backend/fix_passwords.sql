-- Fix Password Hashes
-- Jalankan SQL ini di phpMyAdmin atau MySQL client

-- Update admin password (admin123)
UPDATE users SET password = '$2y$10$YourGeneratedHashHere' WHERE username = 'admin';

-- Update user1 password (user123)  
UPDATE users SET password = '$2y$10$YourGeneratedHashHere' WHERE username = 'user1';

-- Update user2 password (user123)
UPDATE users SET password = '$2y$10$YourGeneratedHashHere' WHERE username = 'user2';

-- ATAU gunakan cara mudah: hapus dan buat ulang user dengan password yang benar
-- Jalankan script PHP di bawah ini untuk generate hash yang benar

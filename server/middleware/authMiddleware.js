// server/middleware/authMiddleware.js
const jwt = require('jsonwebtoken'); // Library untuk JSON Web Tokens
const User = require('../models/User'); // Mengimpor model User (pastikan User.js sudah ada dan benar)

// Middleware 'protect': Memastikan pengguna terautentikasi (sudah login)
exports.protect = async (req, res, next) => {
    let token;

    // Cek apakah ada token di header Authorization (format: Bearer TOKEN)
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            // Ambil token dari header
            token = req.headers.authorization.split(' ')[1]; // Pisahkan 'Bearer' dari TOKEN

            // Verifikasi token
            const decoded = jwt.verify(token, process.env.JWT_SECRET); // Dekode token menggunakan JWT_SECRET

            // Cari pengguna berdasarkan ID dari token dan sertakan di objek request
            // .select('-password') berarti tidak mengambil passwordnya
            req.user = await User.findById(decoded.id).select('-password');

            next(); // Lanjutkan ke middleware/rute berikutnya
        } catch (error) {
            console.error('Error autentikasi:', error.message);
            res.status(401).json({ message: 'Tidak terautentikasi, token gagal.' }); // Token tidak valid
        }
    }

    // Jika tidak ada token sama sekali
    if (!token) {
        res.status(401).json({ message: 'Tidak terautentikasi, tidak ada token.' });
    }
};

// Middleware 'authorize': Memastikan pengguna memiliki peran (role) tertentu
// Contoh penggunaan: authorize(['admin', 'staff'])
exports.authorize = (roles = []) => {
    // Pastikan 'roles' selalu array
    if (typeof roles === 'string') {
        roles = [roles];
    }

    return (req, res, next) => {
        // req.user.role didapatkan dari middleware `protect` yang harus dijalankan sebelumnya
        if (!req.user || !roles.includes(req.user.role)) {
            return res.status(403).json({ message: `Akses ditolak. Peran ${req.user.role} tidak diizinkan.` }); // 403 Forbidden
        }
        next();
    };
};
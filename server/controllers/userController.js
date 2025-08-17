// server/controllers/userController.js
const User = require('../models/User');
const bcrypt = require('bcryptjs');

// Mendapatkan semua user (hanya untuk admin)
exports.getUsers = async (req, res) => {
    try {
        console.log('Permintaan getUsers diterima. Mencari user di database...'); // LOG: Permintaan masuk
        const users = await User.find().select('-password');
        console.log('Data user ditemukan:', users.length); // LOG: Jumlah user yang ditemukan
        res.json(users);
    } catch (error) {
        console.error('Error saat menjalankan getUsers:', error); // LOG: Tampilkan error
        res.status(500).json({ message: 'Terjadi kesalahan server saat mengambil data user.' });
    }
};

// Mendapatkan satu user berdasarkan ID (hanya untuk admin)
exports.getUserById = async (req, res) => {
    try {
        const user = await User.findById(req.params.id).select('-password');
        if (!user) {
            return res.status(404).json({ message: 'User tidak ditemukan.' });
        }
        res.json(user);
    } catch (error) {
        res.status(500).json({ message: 'Terjadi kesalahan server saat mengambil user.' });
    }
};

// Menambah user baru (hanya untuk admin)
exports.createUser = async (req, res) => {
    const { username, email, password, role } = req.body;
    try {
        const userExists = await User.findOne({ username });
        if (userExists) {
            return res.status(400).json({ message: 'Username sudah digunakan.' });
        }
        const user = await User.create({ username, email, password, role });
        res.status(201).json({ message: 'User berhasil ditambahkan.', user: { id: user._id, username: user.username, role: user.role } });
    } catch (error) {
        res.status(500).json({ message: 'Terjadi kesalahan server saat menambah user.' });
    }
};

// Mengedit user (hanya untuk admin)
exports.updateUser = async (req, res) => {
    const { username, email, password, role } = req.body;
    try {
        const user = await User.findById(req.params.id);
        if (!user) {
            return res.status(404).json({ message: 'User tidak ditemukan.' });
        }

        user.username = username || user.username;
        user.email = email || user.email;
        user.role = role || user.role;

        if (password) {
            const salt = await bcrypt.genSalt(10);
            user.password = await bcrypt.hash(password, salt);
        }

        const updatedUser = await user.save();
        res.json({ message: 'User berhasil diperbarui.', user: { id: updatedUser._id, username: updatedUser.username, role: updatedUser.role } });
    } catch (error) {
        res.status(500).json({ message: 'Terjadi kesalahan server saat mengedit user.' });
    }
};

// Menghapus user (hanya untuk admin)
exports.deleteUser = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) {
            return res.status(404).json({ message: 'User tidak ditemukan.' });
        }
        await user.deleteOne();
        res.json({ message: 'User berhasil dihapus.' });
    } catch (error) {
        res.status(500).json({ message: 'Terjadi kesalahan server saat menghapus user.' });
    }
};
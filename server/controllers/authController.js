// server/controllers/authController.js
const User = require('../models/User'); // Mengimpor model User
const jwt = require('jsonwebtoken');   // Library untuk JSON Web Tokens

// Fungsi pembantu untuk membuat token JWT
const generateToken = (id, role, username) => {
    return jwt.sign({ id, role, username }, process.env.JWT_SECRET, {
        expiresIn: '1h',
    });
};

// Controller untuk Registrasi User Baru
exports.registerUser = async (req, res) => {
    const { username, password, role, email } = req.body;
    try {
        let userExists = await User.findOne({ $or: [{ username }, { email }] });
        if (userExists) {
            if (userExists.username === username) {
                return res.status(400).json({ message: 'Username sudah digunakan.' });
            }
            if (userExists.email === email) {
                return res.status(400).json({ message: 'Email sudah digunakan.' });
            }
        }
        const user = await User.create({ username, password, role, email });
        if (user) {
            const token = generateToken(user._id, user.role, user.username);
            res.status(201).json({
                message: 'User berhasil didaftarkan.',
                token,
                user: { id: user._id, username: user.username, role: user.role, email: user.email },
            });
        } else {
            res.status(400).json({ message: 'Data user tidak valid.' });
        }
    } catch (error) {
        console.error('Error saat registrasi user:', error);
        res.status(500).json({ message: 'Server error saat registrasi: ' + error.message });
    }
};

// Controller untuk Login User
exports.loginUser = async (req, res) => {
    const { username, password } = req.body;
    try {
        const user = await User.findOne({ username });
        if (!user || !(await user.matchPassword(password))) {
            return res.status(400).json({ message: 'Username atau password salah.' });
        }
        const token = generateToken(user._id, user.role, user.username);
        res.json({
            message: 'Login berhasil.',
            token,
            user: { id: user._id, username: user.username, role: user.role, email: user.email },
        });
    } catch (error) {
        console.error('Error saat login user:', error);
        res.status(500).json({ message: 'Server error saat login: ' + error.message });
    }
};
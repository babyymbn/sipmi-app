// server/routes/authRoutes.js
const express = require('express');
const router = express.Router();
// IMPOR: Mengimpor fungsi registerUser dan loginUser dari authController
const { registerUser, loginUser } = require('../controllers/authController');

// Rute POST untuk registrasi user baru
router.post('/register', registerUser);

// Rute POST untuk login user
router.post('/login', loginUser);

module.exports = router;
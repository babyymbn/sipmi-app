// server/routes/reportRoutes.js
const express = require('express');
const router = express.Router();
const { getTridharmaReport } = require('../controllers/reportController');
const { protect, authorize } = require('../middleware/authMiddleware');

// Rute untuk mendapatkan laporan (hanya untuk admin/auditor/staff)
router.route('/tridharma')
    .get(protect, authorize(['admin', 'auditor', 'staff']), getTridharmaReport);

module.exports = router;
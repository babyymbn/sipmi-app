// server/routes/financeRoutes.js
const express = require('express');
const router = express.Router();
const { getFinance, createFinance, updateFinance, deleteFinance } = require('../controllers/financeController');
const { protect, authorize } = require('../middleware/authMiddleware');

// Rute CRUD untuk Keuangan, Sarana, dan Prasarana (hanya untuk admin/staff)
router.route('/')
    .get(protect, authorize(['admin', 'staff']), getFinance)
    .post(protect, authorize(['admin', 'staff']), createFinance);

router.route('/:id')
    .put(protect, authorize(['admin', 'staff']), updateFinance)
    .delete(protect, authorize(['admin']), deleteFinance);

module.exports = router;
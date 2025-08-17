// server/routes/sdmRoutes.js
const express = require('express');
const router = express.Router();
const { getSdm, createSdm, updateSdm, deleteSdm } = require('../controllers/sdmController');
const { protect, authorize } = require('../middleware/authMiddleware');

// Rute CRUD untuk SDM (hanya untuk admin/staff)
router.route('/')
    .get(protect, authorize(['admin', 'staff']), getSdm)
    .post(protect, authorize(['admin', 'staff']), createSdm);

router.route('/:id')
    .put(protect, authorize(['admin', 'staff']), updateSdm)
    .delete(protect, authorize(['admin']), deleteSdm);

module.exports = router;
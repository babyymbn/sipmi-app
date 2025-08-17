// server/routes/researchRoutes.js
const express = require('express');
const router = express.Router();
const { getResearch, createResearch, updateResearch, deleteResearch } = require('../controllers/researchController');
const { protect, authorize } = require('../middleware/authMiddleware');

// Rute CRUD untuk Penelitian (hanya untuk admin/staff)
router.route('/')
    .get(protect, authorize(['admin', 'staff']), getResearch)
    .post(protect, authorize(['admin', 'staff']), createResearch);

router.route('/:id')
    .put(protect, authorize(['admin', 'staff']), updateResearch)
    .delete(protect, authorize(['admin']), deleteResearch);

module.exports = router;
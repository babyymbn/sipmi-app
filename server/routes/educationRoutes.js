// server/routes/educationRoutes.js
const express = require('express');
const router = express.Router();
const { getEducation, createEducation, updateEducation, deleteEducation } = require('../controllers/educationController');
const { protect, authorize } = require('../middleware/authMiddleware');

// Rute CRUD untuk Pendidikan (hanya untuk admin/staff)
router.route('/')
    .get(protect, authorize(['admin', 'staff']), getEducation)
    .post(protect, authorize(['admin', 'staff']), createEducation);

router.route('/:id')
    .put(protect, authorize(['admin', 'staff']), updateEducation)
    .delete(protect, authorize(['admin']), deleteEducation);

module.exports = router;
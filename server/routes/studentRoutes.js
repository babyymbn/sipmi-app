// server/routes/studentRoutes.js
const express = require('express');
const router = express.Router();
const { getStudents, createStudent, updateStudent, deleteStudent } = require('../controllers/studentController');
const { protect, authorize } = require('../middleware/authMiddleware');

// Rute CRUD untuk mahasiswa (hanya untuk admin/staff)
router.route('/')
    .get(protect, authorize(['admin', 'staff']), getStudents)
    .post(protect, authorize(['admin', 'staff']), createStudent);

router.route('/:id')
    .put(protect, authorize(['admin', 'staff']), updateStudent)
    .delete(protect, authorize(['admin']), deleteStudent);

module.exports = router;
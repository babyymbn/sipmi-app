// server/routes/communityServiceRoutes.js
const express = require('express');
const router = express.Router();
const { getCommunityService, createCommunityService, updateCommunityService, deleteCommunityService } = require('../controllers/communityServiceController');
const { protect, authorize } = require('../middleware/authMiddleware');

// Rute CRUD untuk Pengabdian (hanya untuk admin/staff)
router.route('/')
    .get(protect, authorize(['admin', 'staff']), getCommunityService)
    .post(protect, authorize(['admin', 'staff']), createCommunityService);

router.route('/:id')
    .put(protect, authorize(['admin', 'staff']), updateCommunityService)
    .delete(protect, authorize(['admin']), deleteCommunityService);

module.exports = router;
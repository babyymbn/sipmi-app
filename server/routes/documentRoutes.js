// server/routes/documentRoutes.js
const express = require('express');
const router = express.Router();
// IMPOR: Fungsi dari documentController
const { uploadDocument, getDocuments, getDocumentById, downloadDocument, deleteDocument } = require('../controllers/documentController');
// IMPOR: Middleware autentikasi dan otorisasi
const { protect, authorize } = require('../middleware/authMiddleware');
// IMPOR: Middleware Multer untuk unggah file
const upload = require('../utils/fileUploader');

// Rute untuk mengunggah dokumen baru (dilindungi, butuh Multer)
router.post('/upload', protect, upload.single('document'), uploadDocument);

// Rute untuk mendapatkan semua dokumen (dilindungi)
router.get('/', protect, getDocuments);

// Rute untuk mendapatkan detail dokumen berdasarkan ID (dilindungi)
router.get('/:id', protect, getDocumentById);

// Rute untuk mengunduh file dokumen (dilindungi)
router.get('/download/:id', protect, downloadDocument);

// Rute untuk menghapus dokumen (dilindungi, hanya admin yang bisa)
router.delete('/:id', protect, authorize(['admin']), deleteDocument);

module.exports = router;
// server/controllers/documentController.js
const Document = require('../models/Document'); // <-- PASTIKAN BARIS INI BENAR
const path = require('path');
const fs = require('fs');

// Controller untuk Mengunggah Dokumen Baru
exports.uploadDocument = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'Tidak ada file yang diunggah.' });
        }

        const { title, description, category, version, status } = req.body;

        if (!title || !category) {
            fs.unlinkSync(req.file.path);
            return res.status(400).json({ message: 'Judul dan kategori dokumen wajib diisi.' });
        }

        const newDocument = new Document({
            title,
            description,
            category,
            filePath: req.file.path,
            fileMimeType: req.file.mimetype,
            uploadedBy: req.user.id,
            version,
            status
        });

        await newDocument.save();
        res.status(201).json({ message: 'Dokumen berhasil diunggah.', document: newDocument });

    } catch (error) {
        if (req.file && fs.existsSync(req.file.path)) {
            fs.unlinkSync(req.file.path);
        }
        console.error('Error saat mengunggah dokumen:', error);
        res.status(500).json({ message: 'Terjadi kesalahan server saat mengunggah dokumen: ' + error.message });
    }
};

// Controller untuk Mendapatkan Semua Dokumen (dengan Filter dan Pencarian)
exports.getDocuments = async (req, res) => {
    try {
        const filter = {};
        if (req.query.category) {
            filter.category = req.query.category;
        }
        if (req.query.search) {
            filter.title = { $regex: req.query.search, $options: 'i' };
        }
        if (req.query.status) {
            filter.status = req.query.status;
        }

        // BARIS INI YANG TERMASUK Document.find()
        const documents = await Document.find(filter)
                                        .populate('uploadedBy', 'username email')
                                        .sort({ createdAt: -1 });

        res.json(documents);
    } catch (error) {
        console.error('Error saat mengambil dokumen:', error);
        res.status(500).json({ message: 'Terjadi kesalahan server saat mengambil dokumen: ' + error.message });
    }
};

// Controller untuk Mendapatkan Detail Dokumen berdasarkan ID
exports.getDocumentById = async (req, res) => {
    try {
        const document = await Document.findById(req.params.id).populate('uploadedBy', 'username email');
        if (!document) {
            return res.status(404).json({ message: 'Dokumen tidak ditemukan.' });
        }
        res.json(document);
    } catch (error) {
        console.error('Error saat mengambil dokumen berdasarkan ID:', error);
        res.status(500).json({ message: 'Terjadi kesalahan server saat mengambil dokumen: ' + error.message });
    }
};

// Controller untuk Mengunduh File Dokumen
exports.downloadDocument = async (req, res) => {
    try {
        const document = await Document.findById(req.params.id);
        if (!document) {
            return res.status(404).json({ message: 'Dokumen tidak ditemukan.' });
        }

        const filePath = path.resolve(document.filePath);
        if (!fs.existsSync(filePath)) {
            return res.status(404).json({ message: 'File tidak ditemukan di server.' });
        }

        res.setHeader('Content-Type', document.fileMimeType || 'application/octet-stream');
        res.setHeader('Content-Disposition', `attachment; filename=${path.basename(filePath)}`);

        res.download(filePath, (err) => {
            if (err) {
                console.error('Error saat mengunduh file:', err);
                return res.status(500).json({ message: 'Terjadi kesalahan server saat mengunduh file.' });
            }
        });
    } catch (error) {
        console.error('Error saat mengunduh dokumen:', error);
        res.status(500).json({ message: 'Terjadi kesalahan server saat mengunduh dokumen: ' + error.message });
    }
};

// Controller untuk Menghapus Dokumen
exports.deleteDocument = async (req, res) => {
    try {
        const document = await Document.findById(req.params.id);
        if (!document) {
            return res.status(404).json({ message: 'Dokumen tidak ditemukan.' });
        }

        if (fs.existsSync(document.filePath)) {
            fs.unlinkSync(document.filePath);
        }

        await document.deleteOne();

        res.json({ message: 'Dokumen berhasil dihapus.' });
    } catch (error) {
        console.error('Error saat menghapus dokumen:', error);
        res.status(500).json({ message: 'Terjadi kesalahan server saat menghapus dokumen: ' + error.message });
    }
};
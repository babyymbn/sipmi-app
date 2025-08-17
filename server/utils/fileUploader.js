// server/utils/fileUploader.js
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Tentukan lokasi penyimpanan file yang diunggah
const uploadsDir = path.join(__dirname, '..', 'uploads');

// Pastikan folder 'uploads' ada, jika tidak, buatlah
if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
}

// Konfigurasi Multer untuk penyimpanan file
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadsDir);
    },
    filename: (req, file, cb) => {
        // PASTIKAN BARIS INI BENAR MENGGUNAKAN TANDA PETIK MIRING (BACKTICKS ` `)
        cb(null, `${Date.now()}-${file.originalname.replace(/\s/g, '_')}`);
    }
});

// Konfigurasi utama Multer
const upload = multer({
    storage: storage
});

module.exports = upload;
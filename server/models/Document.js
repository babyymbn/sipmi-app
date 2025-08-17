// server/models/Document.js
const mongoose = require('mongoose');

// Definisikan skema (struktur) untuk dokumen yang diunggah
const DocumentSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Judul dokumen wajib diisi'],
        trim: true
    },
    description: {
        type: String,
        trim: true
    },
    category: {
        type: String,
        required: [true, 'Kategori dokumen wajib diisi'],
        enum: [ // Kategori dokumen yang diizinkan
            'Visi, Misi, Tujuan, Strategi',
            'Tata Pamong, Tata Kelola, Kerjasama',
            'Mahasiswa',
            'Sumber Daya Manusia',
            'Keuangan, Sarana, Prasarana',
            'Pendidikan',
            'Penelitian',
            'Pengabdian kepada Masyarakat',
            'Luaran dan Capaian Tridharma',
            'Lain-lain' // Opsi jika tidak masuk kategori spesifik
        ],
        message: 'Kategori tidak valid'
    },
    filePath: { // Jalur (path) ke file fisik yang disimpan di server
        type: String,
        required: [true, 'Path file wajib ada']
    },
    fileMimeType: { // Tipe MIME dari file (misal: 'application/pdf', 'image/jpeg')
        type: String
    },
    uploadedBy: { // Referensi ke model User, menunjukkan siapa yang mengunggah
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User', // Nama model yang direferensikan
        required: true
    },
    // Opsi tambahan untuk versi dokumen, status, dll. bisa ditambahkan di sini
    version: {
        type: String,
        default: '1.0'
    },
    status: {
        type: String,
        enum: ['Draft', 'Review', 'Published', 'Archived'],
        default: 'Draft'
    }
}, {
    timestamps: true // Otomatis menambahkan `createdAt` dan `updatedAt`
});

// Ekspor model 'Document'
module.exports = mongoose.model('Document', DocumentSchema);
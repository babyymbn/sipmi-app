// server/models/Student.js
const mongoose = require('mongoose');

const StudentSchema = new mongoose.Schema({
    nim: {
        type: String,
        required: [true, 'NIM wajib diisi'],
        unique: true,
        trim: true
    },
    name: {
        type: String,
        required: [true, 'Nama wajib diisi'],
        trim: true
    },
    email: {
        type: String,
        required: [true, 'Email wajib diisi'],
        unique: true,
        trim: true
    },
    prodi: {
        type: String,
        required: [true, 'Program Studi wajib diisi'],
        enum: [
            'Informatika',
            'Sistem Informasi',
            'Manajemen',
            'Akuntansi',
            'Ilmu Komunikasi',
            'Ilmu Komputer',
            'Teknik Sipil',
            'Sastra Inggris', 
        ]
    },
    angkatan: {
        type: Number,
        required: [true, 'Tahun angkatan wajib diisi']
    },
    status: {
        type: String,
        enum: ['Aktif', 'Cuti', 'Lulus', 'Keluar'],
        default: 'Aktif'
    },
    createdby: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    }
}, { timestamps: true });

module.exports = mongoose.model('Student', StudentSchema);
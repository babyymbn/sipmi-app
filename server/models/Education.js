// server/models/Education.js
const mongoose = require('mongoose');

const EducationSchema = new mongoose.Schema({
    courseCode: {
        type: String,
        required: [true, 'Kode Mata Kuliah wajib diisi'],
        trim: true
    },
    courseName: {
        type: String,
        required: [true, 'Nama Mata Kuliah wajib diisi'],
        trim: true
    },
    sks: {
        type: Number,
        required: [true, 'SKS wajib diisi']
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
    semester: {
        type: Number,
        required: [true, 'Semester wajib diisi']
    },
    rpsUrl: {
        type: String,
        trim: true
    },
    createdby: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    }
}, { timestamps: true });

module.exports = mongoose.model('Education', EducationSchema);
// server/models/Sdm.js
const mongoose = require('mongoose');

const SdmSchema = new mongoose.Schema({
    nip: {
        type: String,
        required: [true, 'NIP/NIDN wajib diisi'],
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
    jabatan: {
        type: String,
        required: [true, 'Jabatan wajib diisi']
    },
    unit: {
        type: String,
        required: [true, 'Unit kerja wajib diisi']
    },
    jenis: {
        type: String,
        enum: ['Dosen', 'Tenaga Kependidikan'],
        required: [true, 'Jenis SDM wajib diisi']
    },
    createdby: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    }
}, { timestamps: true });

module.exports = mongoose.model('Sdm', SdmSchema);
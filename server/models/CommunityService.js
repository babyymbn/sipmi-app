// server/models/CommunityService.js
const mongoose = require('mongoose');

const CommunityServiceSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Judul pengabdian wajib diisi'],
        trim: true
    },
    executor: {
        type: String,
        required: [true, 'Pelaksana wajib diisi'],
        trim: true
    },
    year: {
        type: Number,
        required: [true, 'Tahun pengabdian wajib diisi']
    },
    location: {
        type: String,
        trim: true
    },
    outcome: {
        type: String,
        trim: true
    },
    createdby: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    }
}, { timestamps: true });

module.exports = mongoose.model('CommunityService', CommunityServiceSchema);
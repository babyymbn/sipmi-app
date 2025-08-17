// server/models/Research.js
const mongoose = require('mongoose');

const ResearchSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Judul penelitian wajib diisi'],
        trim: true
    },
    researcher: {
        type: String,
        required: [true, 'Peneliti wajib diisi'],
        trim: true
    },
    year: {
        type: Number,
        required: [true, 'Tahun penelitian wajib diisi']
    },
    funding: {
        type: String,
        trim: true
    },
    publicationUrl: {
        type: String,
        trim: true
    },
    createdby: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    }
}, { timestamps: true });

module.exports = mongoose.model('Research', ResearchSchema);
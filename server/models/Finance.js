// server/models/Finance.js
const mongoose = require('mongoose');

const FinanceSchema = new mongoose.Schema({
    item: {
        type: String,
        required: [true, 'Nama item wajib diisi'],
        trim: true
    },
    description: {
        type: String,
        trim: true
    },
    category: {
        type: String,
        required: [true, 'Kategori wajib diisi'],
        enum: ['Keuangan', 'Sarana', 'Prasarana']
    },
    value: {
        type: Number,
        required: [true, 'Nilai wajib diisi']
    },
    year: {
        type: Number,
        required: [true, 'Tahun wajib diisi']
    },
    createdby: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    }
}, { timestamps: true });

module.exports = mongoose.model('Finance', FinanceSchema);
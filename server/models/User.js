// server/models/User.js
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs'); // Library untuk mengenkripsi password

// Definisikan skema (struktur) untuk user
const UserSchema = new mongoose.Schema({
    username: {
        type: String,
        required: [true, 'Username wajib diisi'],
        unique: true,
        trim: true
    },
    password: {
        type: String,
        required: [true, 'Password wajib diisi'],
        minlength: [6, 'Password minimal 6 karakter']
    },
    role: {
        type: String,
        enum: ['admin', 'auditor', 'staff'],
        default: 'staff'
    },
    email: {
        type: String,
        unique: true,
        sparse: true,
        match: [/^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/, 'Mohon isi email yang valid']
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

// Middleware Mongoose: Hash password sebelum user disimpan ke database
UserSchema.pre('save', async function(next) {
    if (!this.isModified('password')) {
        next();
    }
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
});

// Metode untuk membandingkan password yang dimasukkan dengan password terhash di database
UserSchema.methods.matchPassword = async function(enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
};

// Ekspor model 'User'
module.exports = mongoose.model('User', UserSchema);
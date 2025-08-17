// server/server.js
const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const cors = require('cors');

// 1. Memuat variabel lingkungan dari file .env
dotenv.config({ path: './.env' });

// 2. Menghubungkan ke Database MongoDB
connectDB();

// 3. Inisialisasi aplikasi Express. Ini harus di atas app.use(...)
const app = express();

// 4. Middleware: Fungsi yang berjalan sebelum request mencapai rute
app.use(express.json());
app.use(cors());

// 5. Definisi Rute API
app.use('/api/v1/auth', require('./routes/authRoutes'));
app.use('/api/v1/documents', require('./routes/documentRoutes'));
app.use('/api/v1/users', require('./routes/userRoutes'));
app.use('/api/v1/students', require('./routes/studentRoutes'));
app.use('/api/v1/sdm', require('./routes/sdmRoutes')); 
app.use('/api/v1/finance', require('./routes/FinanceRoutes'));
app.use('/api/v1/education', require('./routes/educationRoutes')); 
app.use('/api/v1/education', require('./routes/educationRoutes'));
app.use('/api/v1/research', require('./routes/researchRoutes'));
app.use('/api/v1/community-service', require('./routes/communityServiceRoutes')); 
app.use('/api/v1/reports', require('./routes/reportRoutes')); //

// 6. Rute Dasar
app.get('/', (req, res) => {
    res.send('API SIPMI berjalan dengan baik!');
});

// 7. Menjalankan Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server Backend SIPMI berjalan di http://localhost:${PORT}`);
    console.log('Tekan CTRL+C untuk menghentikan server.');
});
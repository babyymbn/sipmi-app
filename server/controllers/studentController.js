// server/controllers/studentController.js
const Student = require('../models/Student');

exports.getStudents = async (req, res) => {
    try {
        const students = await Student.find().populate('createdby', 'username');
        res.json(students);
    } catch (error) {
        res.status(500).json({ message: 'Gagal mengambil data mahasiswa.' });
    }
};

exports.createStudent = async (req, res) => {
    const { nim, name, email, prodi, angkatan, status } = req.body;
    try {
        const studentExists = await Student.findOne({ nim });
        if (studentExists) {
            return res.status(400).json({ message: 'NIM sudah terdaftar.' });
        }
        const student = await Student.create({ nim, name, email, prodi, angkatan, status, createdby: req.user.id });
        res.status(201).json({ message: 'Mahasiswa berhasil ditambahkan.', student });
    } catch (error) {
        res.status(500).json({ message: 'Gagal menambahkan mahasiswa.' });
    }
};

exports.updateStudent = async (req, res) => {
    const { name, email, prodi, angkatan, status } = req.body;
    try {
        const student = await Student.findById(req.params.id);
        if (!student) {
            return res.status(404).json({ message: 'Mahasiswa tidak ditemukan.' });
        }
        student.name = name || student.name;
        student.email = email || student.email;
        student.prodi = prodi || student.prodi;
        student.angkatan = angkatan || student.angkatan;
        student.status = status || student.status;
        const updatedStudent = await student.save();
        res.json({ message: 'Data mahasiswa berhasil diperbarui.', student: updatedStudent });
    } catch (error) {
        res.status(500).json({ message: 'Gagal memperbarui data mahasiswa.' });
    }
};

exports.deleteStudent = async (req, res) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);
        if (!student) {
            return res.status(404).json({ message: 'Mahasiswa tidak ditemukan.' });
        }
        res.json({ message: 'Mahasiswa berhasil dihapus.' });
    } catch (error) {
        res.status(500).json({ message: 'Gagal menghapus mahasiswa.' });
    }
};
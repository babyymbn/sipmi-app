// server/controllers/educationController.js
const Education = require('../models/Education');

exports.getEducation = async (req, res) => {
    try {
        const education = await Education.find().populate('createdby', 'username');
        res.json(education);
    } catch (error) {
        res.status(500).json({ message: 'Gagal mengambil data pendidikan.' });
    }
};

exports.createEducation = async (req, res) => {
    const { courseCode, courseName, sks, prodi, semester, rpsUrl } = req.body;
    try {
        const educationExists = await Education.findOne({ courseCode });
        if (educationExists) {
            return res.status(400).json({ message: 'Kode Mata Kuliah sudah terdaftar.' });
        }
        const education = await Education.create({ courseCode, courseName, sks, prodi, semester, rpsUrl, createdby: req.user.id });
        res.status(201).json({ message: 'Data pendidikan berhasil ditambahkan.', education });
    } catch (error) {
        res.status(500).json({ message: 'Gagal menambahkan data pendidikan.' });
    }
};

exports.updateEducation = async (req, res) => {
    const { courseCode, courseName, sks, prodi, semester, rpsUrl } = req.body;
    try {
        const education = await Education.findById(req.params.id);
        if (!education) {
            return res.status(404).json({ message: 'Data pendidikan tidak ditemukan.' });
        }
        education.courseCode = courseCode || education.courseCode;
        education.courseName = courseName || education.courseName;
        education.sks = sks || education.sks;
        education.prodi = prodi || education.prodi;
        education.semester = semester || education.semester;
        education.rpsUrl = rpsUrl || education.rpsUrl;
        const updatedEducation = await education.save();
        res.json({ message: 'Data pendidikan berhasil diperbarui.', education: updatedEducation });
    } catch (error) {
        res.status(500).json({ message: 'Gagal memperbarui data pendidikan.' });
    }
};

exports.deleteEducation = async (req, res) => {
    try {
        const education = await Education.findByIdAndDelete(req.params.id);
        if (!education) {
            return res.status(404).json({ message: 'Data pendidikan tidak ditemukan.' });
        }
        res.json({ message: 'Data pendidikan berhasil dihapus.' });
    } catch (error) {
        res.status(500).json({ message: 'Gagal menghapus data pendidikan.' });
    }
};
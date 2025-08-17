// server/controllers/sdmController.js
const Sdm = require('../models/Sdm');

exports.getSdm = async (req, res) => {
    try {
        const sdm = await Sdm.find().populate('createdby', 'username');
        res.json(sdm);
    } catch (error) {
        res.status(500).json({ message: 'Gagal mengambil data SDM.' });
    }
};

exports.createSdm = async (req, res) => {
    const { nip, name, email, jabatan, unit, jenis } = req.body;
    try {
        const sdmExists = await Sdm.findOne({ nip });
        if (sdmExists) {
            return res.status(400).json({ message: 'NIP/NIDN sudah terdaftar.' });
        }
        const sdm = await Sdm.create({ nip, name, email, jabatan, unit, jenis, createdby: req.user.id });
        res.status(201).json({ message: 'SDM berhasil ditambahkan.', sdm });
    } catch (error) {
        res.status(500).json({ message: 'Gagal menambahkan SDM.' });
    }
};

exports.updateSdm = async (req, res) => {
    const { name, email, jabatan, unit, jenis } = req.body;
    try {
        const sdm = await Sdm.findById(req.params.id);
        if (!sdm) {
            return res.status(404).json({ message: 'SDM tidak ditemukan.' });
        }
        sdm.name = name || sdm.name;
        sdm.email = email || sdm.email;
        sdm.jabatan = jabatan || sdm.jabatan;
        sdm.unit = unit || sdm.unit;
        sdm.jenis = jenis || sdm.jenis;
        const updatedSdm = await sdm.save();
        res.json({ message: 'Data SDM berhasil diperbarui.', sdm: updatedSdm });
    } catch (error) {
        res.status(500).json({ message: 'Gagal memperbarui data SDM.' });
    }
};

exports.deleteSdm = async (req, res) => {
    try {
        const sdm = await Sdm.findByIdAndDelete(req.params.id);
        if (!sdm) {
            return res.status(404).json({ message: 'SDM tidak ditemukan.' });
        }
        res.json({ message: 'SDM berhasil dihapus.' });
    } catch (error) {
        res.status(500).json({ message: 'Gagal menghapus SDM.' });
    }
};
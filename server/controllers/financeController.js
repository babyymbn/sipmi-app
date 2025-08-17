// server/controllers/financeController.js
const Finance = require('../models/Finance');

exports.getFinance = async (req, res) => {
    try {
        const finance = await Finance.find().populate('createdby', 'username');
        res.json(finance);
    } catch (error) {
        res.status(500).json({ message: 'Gagal mengambil data.' });
    }
};

exports.createFinance = async (req, res) => {
    const { item, description, category, value, year } = req.body;
    try {
        const financeItem = await Finance.create({ item, description, category, value, year, createdby: req.user.id });
        res.status(201).json({ message: 'Data berhasil ditambahkan.', finance: financeItem });
    } catch (error) {
        res.status(500).json({ message: 'Gagal menambahkan data.' });
    }
};

exports.updateFinance = async (req, res) => {
    const { item, description, category, value, year } = req.body;
    try {
        const financeItem = await Finance.findById(req.params.id);
        if (!financeItem) {
            return res.status(404).json({ message: 'Data tidak ditemukan.' });
        }
        financeItem.item = item || financeItem.item;
        financeItem.description = description || financeItem.description;
        financeItem.category = category || financeItem.category;
        financeItem.value = value || financeItem.value;
        financeItem.year = year || financeItem.year;
        const updatedItem = await financeItem.save();
        res.json({ message: 'Data berhasil diperbarui.', finance: updatedItem });
    } catch (error) {
        res.status(500).json({ message: 'Gagal memperbarui data.' });
    }
};

exports.deleteFinance = async (req, res) => {
    try {
        const financeItem = await Finance.findByIdAndDelete(req.params.id);
        if (!financeItem) {
            return res.status(404).json({ message: 'Data tidak ditemukan.' });
        }
        res.json({ message: 'Data berhasil dihapus.' });
    } catch (error) {
        res.status(500).json({ message: 'Gagal menghapus data.' });
    }
};
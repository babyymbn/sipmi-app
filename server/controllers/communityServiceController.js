// server/controllers/communityServiceController.js
const CommunityService = require('../models/CommunityService');

exports.getCommunityService = async (req, res) => {
    try {
        const communityService = await CommunityService.find().populate('createdby', 'username');
        res.json(communityService);
    } catch (error) {
        res.status(500).json({ message: 'Gagal mengambil data pengabdian.' });
    }
};

exports.createCommunityService = async (req, res) => {
    const { title, executor, year, location, outcome } = req.body;
    try {
        const communityService = await CommunityService.create({ title, executor, year, location, outcome, createdby: req.user.id });
        res.status(201).json({ message: 'Data pengabdian berhasil ditambahkan.', communityService });
    } catch (error) {
        res.status(500).json({ message: 'Gagal menambahkan data pengabdian.' });
    }
};

exports.updateCommunityService = async (req, res) => {
    const { title, executor, year, location, outcome } = req.body;
    try {
        const communityService = await CommunityService.findById(req.params.id);
        if (!communityService) {
            return res.status(404).json({ message: 'Data pengabdian tidak ditemukan.' });
        }
        communityService.title = title || communityService.title;
        communityService.executor = executor || communityService.executor;
        communityService.year = year || communityService.year;
        communityService.location = location || communityService.location;
        communityService.outcome = outcome || communityService.outcome;
        const updatedCommunityService = await communityService.save();
        res.json({ message: 'Data pengabdian berhasil diperbarui.', communityService: updatedCommunityService });
    } catch (error) {
        res.status(500).json({ message: 'Gagal memperbarui data pengabdian.' });
    }
};

exports.deleteCommunityService = async (req, res) => {
    try {
        const communityService = await CommunityService.findByIdAndDelete(req.params.id);
        if (!communityService) {
            return res.status(404).json({ message: 'Data pengabdian tidak ditemukan.' });
        }
        res.json({ message: 'Data pengabdian berhasil dihapus.' });
    } catch (error) {
        res.status(500).json({ message: 'Gagal menghapus data pengabdian.' });
    }
};
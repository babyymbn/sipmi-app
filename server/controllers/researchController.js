// server/controllers/researchController.js
const Research = require('../models/Research');

exports.getResearch = async (req, res) => {
    try {
        const research = await Research.find().populate('createdby', 'username');
        res.json(research);
    } catch (error) {
        res.status(500).json({ message: 'Gagal mengambil data penelitian.' });
    }
};

exports.createResearch = async (req, res) => {
    const { title, researcher, year, funding, publicationUrl } = req.body;
    try {
        const research = await Research.create({ title, researcher, year, funding, publicationUrl, createdby: req.user.id });
        res.status(201).json({ message: 'Data penelitian berhasil ditambahkan.', research });
    } catch (error) {
        res.status(500).json({ message: 'Gagal menambahkan data penelitian.' });
    }
};

exports.updateResearch = async (req, res) => {
    const { title, researcher, year, funding, publicationUrl } = req.body;
    try {
        const research = await Research.findById(req.params.id);
        if (!research) {
            return res.status(404).json({ message: 'Data penelitian tidak ditemukan.' });
        }
        research.title = title || research.title;
        research.researcher = researcher || research.researcher;
        research.year = year || research.year;
        research.funding = funding || research.funding;
        research.publicationUrl = publicationUrl || research.publicationUrl;
        const updatedResearch = await research.save();
        res.json({ message: 'Data penelitian berhasil diperbarui.', research: updatedResearch });
    } catch (error) {
        res.status(500).json({ message: 'Gagal memperbarui data penelitian.' });
    }
};

exports.deleteResearch = async (req, res) => {
    try {
        const research = await Research.findByIdAndDelete(req.params.id);
        if (!research) {
            return res.status(404).json({ message: 'Data penelitian tidak ditemukan.' });
        }
        res.json({ message: 'Data penelitian berhasil dihapus.' });
    } catch (error) {
        res.status(500).json({ message: 'Gagal menghapus data penelitian.' });
    }
};
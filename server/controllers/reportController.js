// server/controllers/reportController.js
const Research = require('../models/Research');
const CommunityService = require('../models/CommunityService');
const Education = require('../models/Education');

exports.getTridharmaReport = async (req, res) => {
    try {
        const totalResearch = await Research.countDocuments();
        const totalCommunityService = await CommunityService.countDocuments();
        const totalEducation = await Education.countDocuments();

        const researchByYear = await Research.aggregate([
            { $group: { _id: '$year', count: { $sum: 1 } } },
            { $sort: { _id: 1 } }
        ]);

        const communityServiceByYear = await CommunityService.aggregate([
            { $group: { _id: '$year', count: { $sum: 1 } } },
            { $sort: { _id: 1 } }
        ]);

        res.json({
            totalResearch,
            totalCommunityService,
            totalEducation,
            researchByYear,
            communityServiceByYear
        });
    } catch (error) {
        res.status(500).json({ message: 'Gagal mengambil data laporan.' });
    }
};
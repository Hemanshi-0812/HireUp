const User = require('../models/User');
const Company = require('../models/Company');

const getDashboardStats = async (req, res) => {
    try {
        const [totalPeople, totalRecruiters, totalCandidates, totalCompanies] = await Promise.all([
            User.countDocuments(),
            User.countDocuments({ role: 'Recruiter' }),
            User.countDocuments({ role: 'Candidate' }),
            Company.countDocuments(),
        ]);

        res.json({
            totalPeople,
            totalRecruiters,
            totalCandidates,
            totalCompanies,
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Failed to load dashboard stats' });
    }
};

module.exports = {
    getDashboardStats,
};

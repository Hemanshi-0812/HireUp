const Company = require('../models/Company');

// @desc    Get recruiter profile
// @route   GET /api/recruiter/profile
// @access  Private (Recruiter)
const getProfile = async (req, res) => {
    try {
        // req.company is already attached by verifyRecruiter middleware
        res.json(req.company);
    } catch (error) {
        console.error('Error in getProfile:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Update recruiter profile
// @route   PATCH /api/recruiter/profile
// @access  Private (Recruiter)
const updateProfile = async (req, res) => {
    try {
        // Exclude email and name from being updated by recruiter
        const { email, name, ...updateFields } = req.body;

        const updatedCompany = await Company.findByIdAndUpdate(
            req.company._id,
            { $set: updateFields },
            { new: true, runValidators: true }
        ).select('-password');

        res.json(updatedCompany);
    } catch (error) {
        console.error('Error in updateProfile:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

module.exports = {
    getProfile,
    updateProfile
};

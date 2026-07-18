const User = require('../models/User');
const Application = require('../models/Application');

// @desc    Update candidate profile
// @route   PUT /api/candidates/profile
// @access  Private (Candidate)
const updateProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        const { education, experience, projects, skills, certifications, languages, achievements } = req.body;

        if (education) user.education = education;
        if (experience) user.experience = experience;
        if (projects) user.projects = projects;
        if (skills) user.skills = skills;
        if (certifications) user.certifications = certifications;
        if (languages) user.languages = languages;
        if (achievements) user.achievements = achievements;

        const updatedUser = await user.save();
        res.json(updatedUser);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Get candidate profile
// @route   GET /api/candidates/profile
// @access  Private (Candidate)
const getProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user.id)
            .populate('savedJobs')
            .populate({
                path: 'appliedJobs',
                populate: { path: 'job' }
            });
        
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.json(user);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Save a job
// @route   POST /api/candidates/saved-jobs/:id
// @access  Private (Candidate)
const saveJob = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        const jobId = req.params.id;

        if (!user.savedJobs.includes(jobId)) {
            user.savedJobs.push(jobId);
            await user.save();
        }
        res.json({ message: 'Job saved successfully', savedJobs: user.savedJobs });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Get application history
// @route   GET /api/candidates/applications
// @access  Private (Candidate)
const getApplicationHistory = async (req, res) => {
    try {
        const applications = await Application.find({ candidate: req.user.id })
            .populate('job', 'title location company')
            .populate('resume', 'fileName fileUrl');
        res.json(applications);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

module.exports = {
    updateProfile,
    getProfile,
    saveJob,
    getApplicationHistory
};

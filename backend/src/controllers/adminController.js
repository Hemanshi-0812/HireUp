const User = require('../models/User');
const Job = require('../models/Job');
const Company = require('../models/Company');
const Application = require('../models/Application');

// @desc    Get all users
// @route   GET /api/admins/users
// @access  Private (Admin)
const getUsers = async (req, res) => {
    try {
        const users = await User.find({}).select('-password');
        res.json(users);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Delete user
// @route   DELETE /api/admins/users/:id
// @access  Private (Admin)
const deleteUser = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        await user.deleteOne();
        res.json({ message: 'User removed' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Get all jobs
// @route   GET /api/admins/jobs
// @access  Private (Admin)
const getJobs = async (req, res) => {
    try {
        const jobs = await Job.find({}).populate('company', 'name');
        res.json(jobs);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Delete job
// @route   DELETE /api/admins/jobs/:id
// @access  Private (Admin)
const deleteJob = async (req, res) => {
    try {
        const job = await Job.findById(req.params.id);
        if (!job) {
            return res.status(404).json({ message: 'Job not found' });
        }
        await job.deleteOne();
        res.json({ message: 'Job removed' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Get all companies
// @route   GET /api/admins/companies
// @access  Private (Admin)
const getCompanies = async (req, res) => {
    try {
        const companies = await Company.find({});
        res.json(companies);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Get dashboard analytics & charts
// @route   GET /api/admin/analytics
// @access  Private (Admin)
const getDashboardAnalytics = async (req, res) => {
    try {
        const totalCandidates = await User.countDocuments({ role: 'Candidate' });
        const totalCompanies = await Company.countDocuments();
        const pendingCompanyApprovals = await Company.countDocuments({ registrationStatus: 'pending' });
        const totalJobsPosted = await Job.countDocuments();
        const totalApplications = await Application.countDocuments();

        const oneWeekAgo = new Date();
        oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);

        const newCandidatesThisWeek = await User.countDocuments({ role: 'Candidate', createdAt: { $gte: oneWeekAgo } });
        const newCompaniesThisWeek = await Company.countDocuments({ createdAt: { $gte: oneWeekAgo } });

        const oneMonthAgo = new Date();
        oneMonthAgo.setMonth(oneMonthAgo.getMonth() - 1);
        const applicationsThisMonth = await Application.countDocuments({ createdAt: { $gte: oneMonthAgo } });

        // Chart Data: Applications over time (last 7 days)
        const appsOverTime = await Application.aggregate([
            { $match: { createdAt: { $gte: oneWeekAgo } } },
            {
                $group: {
                    _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
                    count: { $sum: 1 }
                }
            },
            { $sort: { _id: 1 } }
        ]);

        const jobsByType = await Job.aggregate([
            {
                $group: {
                    _id: "$type",
                    count: { $sum: 1 }
                }
            }
        ]);

        res.json({
            stats: {
                totalCandidates,
                totalCompanies,
                pendingCompanyApprovals,
                totalJobsPosted,
                totalApplications,
                newSignupsThisWeek: {
                    candidates: newCandidatesThisWeek,
                    companies: newCompaniesThisWeek
                },
                applicationsThisMonth,
                topSkillsInDemand: ['React', 'Node.js', 'Python', 'AWS', 'TypeScript'], // Mocked for now
                resumeUploadsCount: 0,
                skillAnalysisRunsCount: 0
            },
            charts: {
                applicationsOverTime: appsOverTime,
                jobsByType: jobsByType
            }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Get detailed admin reports
// @route   GET /api/admins/reports
// @access  Private (Admin)
const getReports = async (req, res) => {
    try {
        // Example report: Top companies by job postings
        const topCompanies = await Job.aggregate([
            { $group: { _id: "$company", jobCount: { $sum: 1 } } },
            { $sort: { jobCount: -1 } },
            { $limit: 5 },
            { $lookup: { from: 'companies', localField: '_id', foreignField: '_id', as: 'companyDetails' } },
            { $unwind: "$companyDetails" },
            { $project: { companyName: "$companyDetails.name", jobCount: 1 } }
        ]);

        res.json({ topCompanies });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

module.exports = {
    getUsers,
    deleteUser,
    getJobs,
    deleteJob,
    getCompanies,
    getDashboardAnalytics,
    getReports
};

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
// @route   GET /api/admins/analytics
// @access  Private (Admin)
const getDashboardAnalytics = async (req, res) => {
    try {
        const userCount = await User.countDocuments();
        const candidateCount = await User.countDocuments({ role: 'Candidate' });
        const recruiterCount = await User.countDocuments({ role: 'Recruiter' });
        const jobCount = await Job.countDocuments();
        const applicationCount = await Application.countDocuments();
        const companyCount = await Company.countDocuments();

        // Chart Data: Applications over time (last 7 days)
        const sevenDaysAgo = new Date();
        sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

        const appsOverTime = await Application.aggregate([
            { $match: { createdAt: { $gte: sevenDaysAgo } } },
            {
                $group: {
                    _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
                    count: { $sum: 1 }
                }
            },
            { $sort: { _id: 1 } }
        ]);

        // Chart Data: Jobs by Type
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
                users: {
                    total: userCount,
                    candidates: candidateCount,
                    recruiters: recruiterCount
                },
                jobs: jobCount,
                applications: applicationCount,
                companies: companyCount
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

<<<<<<< HEAD
// @desc    Get pending recruiter approval requests
// @route   GET /api/admins/pending-recruiters
// @access  Private (Admin)
const getPendingRecruiters = async (req, res) => {
    try {
        const pendingRecruiters = await User.find({
            role: 'Recruiter',
            $or: [{ approvalStatus: 'Pending' }, { isApproved: false }]
        }).select('-password').populate('company');

        res.json(pendingRecruiters);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error fetching pending recruiters' });
    }
};

// @desc    Approve a recruiter account
// @route   PUT /api/admins/approve-recruiter/:id
// @access  Private (Admin)
const approveRecruiter = async (req, res) => {
    try {
        const recruiter = await User.findById(req.params.id);
        if (!recruiter || recruiter.role !== 'Recruiter') {
            return res.status(404).json({ message: 'Recruiter not found' });
        }

        recruiter.approvalStatus = 'Approved';
        recruiter.isApproved = true;
        await recruiter.save();

        res.json({ message: 'Recruiter account approved successfully', recruiter });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error approving recruiter' });
    }
};

// @desc    Reject a recruiter account request
// @route   PUT /api/admins/reject-recruiter/:id
// @access  Private (Admin)
const rejectRecruiter = async (req, res) => {
    try {
        const recruiter = await User.findById(req.params.id);
        if (!recruiter || recruiter.role !== 'Recruiter') {
            return res.status(404).json({ message: 'Recruiter not found' });
        }

        recruiter.approvalStatus = 'Rejected';
        recruiter.isApproved = false;
        await recruiter.save();

        res.json({ message: 'Recruiter account registration request rejected', recruiter });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error rejecting recruiter' });
    }
};

=======
>>>>>>> origin/vedi
module.exports = {
    getUsers,
    deleteUser,
    getJobs,
    deleteJob,
    getCompanies,
    getDashboardAnalytics,
<<<<<<< HEAD
    getReports,
    getPendingRecruiters,
    approveRecruiter,
    rejectRecruiter
=======
    getReports
>>>>>>> origin/vedi
};

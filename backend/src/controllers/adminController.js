const User = require('../models/User');
const Job = require('../models/Job');
const Company = require('../models/Company');

const getUsers = async (req, res) => {
    try {
        const { role } = req.query;
        const filter = role ? { role } : {};
        const users = await User.find(filter)
            .select('-password')
            .sort({ createdAt: -1 });

        res.json(users);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

const createUser = async (req, res) => {
    try {
        const { name, email, password, role, company } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({ message: 'Please provide name, email, and password' });
        }
        
        if (role === 'Recruiter') {
            if (!company) {
                return res.status(400).json({ message: 'Company is required for recruiters' });
            }
            const companyExists = await Company.findById(company);
            if (!companyExists) {
                return res.status(400).json({ message: 'Invalid company selected' });
            }
        }

        const user = await User.create({
            name,
            email,
            password,
            role: role || 'Candidate',
            ...(role === 'Recruiter' && company && { company })
        });
        
        if (role === 'Recruiter' && company) {
            await Company.findByIdAndUpdate(company, { $push: { recruiters: user._id } });
        }

        const createdUser = await User.findById(user._id).select('-password');
        res.status(201).json(createdUser);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

const updateUser = async (req, res) => {
    try {
        const { password, ...updates } = req.body;

        const user = await User.findById(req.params.id);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        Object.assign(user, updates);
        // Only touch the password if one was actually supplied — assigning it
        // here (instead of findByIdAndUpdate) lets the model's pre('save')
        // hook hash it, avoiding a plaintext password being stored.
        if (password) {
            user.password = password;
        }

        await user.save();

        const safeUser = await User.findById(user._id).select('-password');
        res.json(safeUser);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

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

const getJobs = async (req, res) => {
    try {
        const jobs = await Job.find().populate('company', 'name').sort({ createdAt: -1 });
        res.json(jobs);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

const createJob = async (req, res) => {
    try {
        const { title, description, company, requirements, location, salaryRange, type } = req.body;

        if (!title || !description || !company) {
            return res.status(400).json({ message: 'Please provide title, description, and company' });
        }

        const job = await Job.create({
            title,
            description,
            requirements,
            company,
            recruiter: req.user?.id,
            location,
            salaryRange,
            type
        });

        res.status(201).json(job);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

const updateJob = async (req, res) => {
    try {
        const job = await Job.findByIdAndUpdate(req.params.id, req.body, { new: true });

        if (!job) {
            return res.status(404).json({ message: 'Job not found' });
        }

        res.json(job);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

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

const getCompanies = async (req, res) => {
    try {
        const companies = await Company.find().populate('recruiters', 'name email').sort({ createdAt: -1 });
        res.json(companies);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

const getCompanyRecruiters = async (req, res) => {
    try {
        const company = await Company.findById(req.params.id).populate('recruiters', '-password');
        if (!company) {
            return res.status(404).json({ message: 'Company not found' });
        }
        res.json(company.recruiters);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

const createCompany = async (req, res) => {
    try {
        const { name, description, website, location } = req.body;

        if (!name || !description || !location) {
            return res.status(400).json({ message: 'Please provide name, description, and location' });
        }

        const company = await Company.create({
            name,
            description,
            website,
            location
        });

        res.status(201).json(company);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

const updateCompany = async (req, res) => {
    try {
        const company = await Company.findByIdAndUpdate(req.params.id, req.body, { new: true });

        if (!company) {
            return res.status(404).json({ message: 'Company not found' });
        }

        res.json(company);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

const deleteCompany = async (req, res) => {
    try {
        const company = await Company.findById(req.params.id);

        if (!company) {
            return res.status(404).json({ message: 'Company not found' });
        }

        await company.deleteOne();
        res.json({ message: 'Company removed' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

const uploadCompanyLogo = async (req, res) => {
    try {
        const company = await Company.findById(req.params.id);

        if (!company) {
            return res.status(404).json({ message: 'Company not found' });
        }

        company.logo = req.file?.path || req.body.logo || company.logo;
        await company.save();

        res.json(company);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

const getDashboardAnalytics = async (req, res) => {
    try {
        const [userCount, jobCount, companyCount, openJobCount] = await Promise.all([
            User.countDocuments(),
            Job.countDocuments(),
            Company.countDocuments(),
            Job.countDocuments({ status: 'Open' })
        ]);

        res.json({
            userCount,
            jobCount,
            companyCount,
            openJobCount
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

const getReports = async (req, res) => {
    try {
        const [userCount, jobCount, companyCount, topCompanies] = await Promise.all([
            User.countDocuments(),
            Job.countDocuments(),
            Company.countDocuments(),
            Company.aggregate([
                {
                    $lookup: {
                        from: 'jobs',
                        localField: '_id',
                        foreignField: 'company',
                        as: 'jobs'
                    }
                },
                {
                    $project: {
                        _id: 0,
                        companyName: '$name',
                        logo: 1,
                        jobCount: { $size: '$jobs' }
                    }
                },
                { $sort: { jobCount: -1, companyName: 1 } }
            ])
        ]);

        res.json({
            summary: {
                users: userCount,
                jobs: jobCount,
                companies: companyCount
            },
            topCompanies
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Search across users, jobs, and companies
// @route   GET /api/admins/search?q=query
// @access  Private (Admin)
const globalSearch = async (req, res) => {
    try {
        const q = (req.query.q || '').trim();
        if (!q) {
            return res.json({ users: [], jobs: [], companies: [] });
        }

        const regex = new RegExp(q, 'i');

        const [users, jobs, companies] = await Promise.all([
            User.find({ $or: [{ name: regex }, { email: regex }] })
                .select('-password')
                .limit(10),
            Job.find({ title: regex })
                .populate('company', 'name')
                .limit(10),
            Company.find({ $or: [{ name: regex }, { location: regex }] })
                .limit(10),
        ]);

        res.json({ users, jobs, companies });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

module.exports = {
    getUsers,
    createUser,
    updateUser,
    deleteUser,
    getJobs,
    createJob,
    updateJob,
    deleteJob,
    getCompanies,
    getCompanyRecruiters,
    createCompany,
    updateCompany,
    deleteCompany,
    uploadCompanyLogo,
    getDashboardAnalytics,
    getReports,
    globalSearch
};
// ---- Application Management (Admin) ----
const Application = require('../models/Application');

const getApplications = async (req, res) => {
    try {
        const { status, search } = req.query;
        const filter = {};
        if (status) filter.status = status;

        const applications = await Application.find(filter)
            .populate('job', 'title company')
            .populate('candidate', 'name email')
            .populate('resume', 'fileName')
            .sort({ createdAt: -1 });

        res.json(applications);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

const updateApplicationStatus = async (req, res) => {
    try {
        const { status, notes } = req.body;
        const application = await Application.findByIdAndUpdate(
            req.params.id,
            { ...(status && { status }), ...(notes !== undefined && { notes }) },
            { new: true }
        ).populate('job', 'title').populate('candidate', 'name email');

        if (!application) {
            return res.status(404).json({ message: 'Application not found' });
        }
        res.json(application);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

const deleteApplication = async (req, res) => {
    try {
        const application = await Application.findByIdAndDelete(req.params.id);
        if (!application) {
            return res.status(404).json({ message: 'Application not found' });
        }
        res.json({ message: 'Application deleted' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// ---- Candidate Management (Admin) ----
const getCandidates = async (req, res) => {
    try {
        const candidates = await User.find({ role: 'Candidate' })
            .select('-password')
            .sort({ createdAt: -1 });
        res.json(candidates);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

module.exports.getApplications = getApplications;
module.exports.updateApplicationStatus = updateApplicationStatus;
module.exports.deleteApplication = deleteApplication;
module.exports.getCandidates = getCandidates;

const Company = require('../models/Company');
const Job = require('../models/Job');
const Application = require('../models/Application');
const User = require('../models/User');

const updateCompanyProfile = async (req, res) => {
    try {
        if (req.method === 'GET') {
            return res.json(req.user); // req.user is the Company
        }

        const { name, description, website, location, logo, industry, companySize } = req.body;
        
        const company = req.user;

        company.name = name || company.name;
        company.description = description || company.description;
        company.website = website || company.website;
        company.location = location || company.location;
        company.logo = logo || company.logo;
        if (industry) company.industry = industry;
        if (companySize) company.companySize = companySize;
        
        await company.save();

        res.status(200).json(company);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Create a job
// @route   POST /api/recruiters/jobs
// @access  Private (Recruiter)
const createJob = async (req, res) => {
    try {
        const company = req.user;
        
        if (!company || company.registrationStatus !== 'approved' || !company.isActive) {
            return res.status(403).json({ message: 'Your company account is not yet approved by admin.' });
        }

        const { title, description, requirements, skillsRequired, location, salaryRange, jobType, experienceLevel, department } = req.body;

        const job = await Job.create({
            title,
            description,
            requirements,
            skillsRequired,
            postedBy: company._id,
            location,
            salaryRange,
            jobType,
            experienceLevel,
            department,
            status: 'open'
        });

        res.status(201).json(job);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Get recruiter's jobs
// @route   GET /api/recruiters/jobs
// @access  Private (Recruiter)
const getRecruiterJobs = async (req, res) => {
    try {
        const jobs = await Job.find({ postedBy: req.user._id }).sort({ createdAt: -1 });
        res.json(jobs);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Update job
// @route   PUT /api/recruiters/jobs/:id
// @access  Private (Recruiter)
const updateJob = async (req, res) => {
    try {
        const job = await Job.findById(req.params.id);
        
        if (!job) {
            return res.status(404).json({ message: 'Job not found' });
        }

        if (job.postedBy.toString() !== req.user.id.toString()) {
            return res.status(401).json({ message: 'Not authorized to update this job' });
        }

        const updatedJob = await Job.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(updatedJob);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Delete job
// @route   DELETE /api/recruiters/jobs/:id
// @access  Private (Recruiter)
const deleteJob = async (req, res) => {
    try {
        const job = await Job.findById(req.params.id);
        
        if (!job) {
            return res.status(404).json({ message: 'Job not found' });
        }

        if (job.postedBy.toString() !== req.user.id.toString()) {
            return res.status(401).json({ message: 'Not authorized to delete this job' });
        }

        await job.deleteOne();
        res.json({ message: 'Job removed' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Get applicants for a job
// @route   GET /api/recruiters/jobs/:id/applicants
// @access  Private (Recruiter)
const getApplicants = async (req, res) => {
    try {
        const job = await Job.findById(req.params.id);
        if (!job || job.postedBy.toString() !== req.user.id.toString()) {
            return res.status(401).json({ message: 'Not authorized' });
        }

        const applications = await Application.find({ job: req.params.id })
            .populate('candidate', 'name email education experience skills avatar location')
            .populate('resume', 'fileName fileUrl');

        res.json(applications);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Update application status (e.g., schedule interview)
// @route   PUT /api/recruiters/applications/:id
// @access  Private (Recruiter)
const updateApplicationStatus = async (req, res) => {
    try {
        const { status, notes } = req.body;
        const application = await Application.findById(req.params.id).populate('job');

        if (!application) {
            return res.status(404).json({ message: 'Application not found' });
        }

        if (application.job.postedBy.toString() !== req.user.id.toString()) {
            return res.status(401).json({ message: 'Not authorized' });
        }

        application.status = status || application.status;
        application.notes = notes || application.notes;

        const updatedApplication = await application.save();
        res.json(updatedApplication);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Get dashboard stats
// @route   GET /api/recruiters/dashboard/stats
// @access  Private (Recruiter)
const getDashboardStats = async (req, res) => {
    try {
        const company = req.user;
        const jobs = await Job.find({ postedBy: company._id });
        const jobIds = jobs.map(j => j._id);
        
        const applications = await Application.find({ job: { $in: jobIds } })
            .populate('candidate', 'name avatar')
            .populate('job', 'title')
            .sort({ createdAt: -1 });

        const activeJobs = jobs.filter(j => j.status === 'open').length;
        const closedJobs = jobs.filter(j => j.status === 'closed').length;

        // Calculate profile completeness
        let completeness = 0;
        if (company.name) completeness += 20;
        if (company.description) completeness += 20;
        if (company.location) completeness += 20;
        if (company.website) completeness += 20;
        if (company.logo) completeness += 20;

        const oneWeekAgo = new Date();
        oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
        const recentApplications = applications.filter(a => new Date(a.createdAt) > oneWeekAgo);

        // Best performing job
        let topJob = null;
        if (jobs.length > 0) {
            topJob = jobs.reduce((prev, current) => {
                const prevCount = applications.filter(a => a.job._id.toString() === prev._id.toString()).length;
                const currCount = applications.filter(a => a.job._id.toString() === current._id.toString()).length;
                return (currCount > prevCount) ? current : prev;
            });
        }
        
        const topJobCount = topJob ? applications.filter(a => a.job._id.toString() === topJob._id.toString()).length : 0;

        res.json({
            activeJobs,
            closedJobs,
            totalApplicationsReceived: applications.length,
            profileCompleteness: completeness,
            applicationsThisWeek: recentApplications.length,
            recentApplicants: applications.slice(0, 5).map(a => ({
                id: a._id,
                candidateName: a.candidate?.name || 'Unknown',
                candidateAvatar: a.candidate?.avatar || null,
                jobTitle: a.job?.title || 'Unknown',
                status: a.status,
                appliedAt: a.createdAt
            })),
            topPerformingJob: topJob ? {
                title: topJob.title,
                applicationsCount: topJobCount
            } : null
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

module.exports = {
    updateCompanyProfile,
    createJob,
    getRecruiterJobs,
    updateJob,
    deleteJob,
    getApplicants,
    updateApplicationStatus,
    getDashboardStats
};

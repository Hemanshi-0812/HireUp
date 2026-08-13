const Company = require('../models/Company');
const Job = require('../models/Job');
const Application = require('../models/Application');
const User = require('../models/User');

// @desc    Create or update company profile
// @route   POST /api/recruiters/company
// @access  Private (Recruiter)
const updateCompanyProfile = async (req, res) => {
    try {
        const { name, description, website, location, logo } = req.body;
        
        let company = await Company.findOne({ recruiters: req.user.id });

        if (company) {
            // Update
            company.name = name || company.name;
            company.description = description || company.description;
            company.website = website || company.website;
            company.location = location || company.location;
            company.logo = logo || company.logo;
            await company.save();
        } else {
            // Create
            company = await Company.create({
                name,
                description,
                website,
                location,
                logo,
                recruiters: [req.user.id]
            });
            // Update user's company ref
            const user = await User.findById(req.user.id);
            user.company = company._id;
            await user.save();
        }

        res.status(201).json(company);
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
        const company = await Company.findOne({ recruiters: req.user.id });
        if (!company) {
            return res.status(400).json({ message: 'Please create a company profile first' });
        }

        const { title, description, requirements, location, salaryRange, type } = req.body;

        const job = await Job.create({
            title,
            description,
            requirements,
            company: company._id,
            recruiter: req.user.id,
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

// @desc    Get recruiter's jobs
// @route   GET /api/recruiters/jobs
// @access  Private (Recruiter)
const getRecruiterJobs = async (req, res) => {
    try {
        const jobs = await Job.find({ recruiter: req.user.id }).populate('applicants');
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

        if (job.recruiter.toString() !== req.user.id.toString()) {
            return res.status(401).json({ message: 'Not authorized to update this job' });
        }

        // Strip fields a recruiter shouldn't be able to reassign via body injection
        const { recruiter, company, ...safeUpdates } = req.body;

        const updatedJob = await Job.findByIdAndUpdate(req.params.id, safeUpdates, { new: true });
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

        if (job.recruiter.toString() !== req.user.id.toString()) {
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
        if (!job || job.recruiter.toString() !== req.user.id.toString()) {
            return res.status(401).json({ message: 'Not authorized' });
        }

        const applications = await Application.find({ job: req.params.id })
            .populate('candidate', 'name email education experience skills')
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

        if (application.job.recruiter.toString() !== req.user.id.toString()) {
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

module.exports = {
    updateCompanyProfile,
    createJob,
    getRecruiterJobs,
    updateJob,
    deleteJob,
    getApplicants,
    updateApplicationStatus
};
const Job = require('../models/Job');
const Application = require('../models/Application');

// @desc    Get all active jobs
// @route   GET /api/jobs
// @access  Public
const getActiveJobs = async (req, res) => {
    try {
        const jobs = await Job.find({ status: 'Open' }).populate('company', 'name location logo');
        res.json(jobs);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Get job by ID
// @route   GET /api/jobs/:id
// @access  Public
const getJobById = async (req, res) => {
    try {
        const job = await Job.findById(req.params.id).populate('company', 'name description location website logo');
        if (!job) {
            return res.status(404).json({ message: 'Job not found' });
        }
        res.json(job);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Apply for a job
// @route   POST /api/jobs/:id/apply
// @access  Private (Candidate)
const applyForJob = async (req, res) => {
    try {
        const { resumeId } = req.body; // Expecting resume ObjectId

        const job = await Job.findById(req.params.id);
        if (!job) {
            return res.status(404).json({ message: 'Job not found' });
        }

        // Check if already applied
        const existingApplication = await Application.findOne({
            job: req.params.id,
            candidate: req.user.id
        });

        if (existingApplication) {
            return res.status(400).json({ message: 'You have already applied for this job' });
        }

        const application = await Application.create({
            job: req.params.id,
            candidate: req.user.id,
            resume: resumeId
        });

        // Add to job applicants
        job.applicants.push(application._id);
        await job.save();

        res.status(201).json(application);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

module.exports = {
    getActiveJobs,
    getJobById,
    applyForJob
};

const Job = require('../models/Job');
const Application = require('../models/Application');

// @desc    Create a job
// @route   POST /api/recruiter/jobs
// @access  Private (Recruiter)
const createJob = async (req, res) => {
    try {
        const {
            title, description, responsibilities, requirements, skillsRequired,
            department, jobType, experienceLevel, location, salaryRange,
            numberOfOpenings, applicationDeadline, status
        } = req.body;

        const job = await Job.create({
            title,
            description,
            responsibilities,
            requirements,
            skillsRequired,
            department,
            jobType,
            experienceLevel,
            location,
            salaryRange,
            numberOfOpenings,
            applicationDeadline,
            status: status || 'draft',
            postedBy: req.company._id
        });

        res.status(201).json(job);
    } catch (error) {
        console.error('Error in createJob:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Get recruiter's jobs
// @route   GET /api/recruiter/jobs
// @access  Private (Recruiter)
const getRecruiterJobs = async (req, res) => {
    try {
        const { status, search, page = 1, limit = 10 } = req.query;

        let query = { postedBy: req.company._id };

        if (status && status !== 'all') {
            query.status = status;
        }

        if (search) {
            query.$text = { $search: search };
        }

        const skip = (page - 1) * limit;
        const total = await Job.countDocuments(query);
        const jobs = await Job.find(query)
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(parseInt(limit));

        res.json({
            jobs,
            total,
            page: parseInt(page),
            pages: Math.ceil(total / limit)
        });
    } catch (error) {
        console.error('Error in getRecruiterJobs:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Get job by ID
// @route   GET /api/recruiter/jobs/:id
// @access  Private (Recruiter)
const getJobById = async (req, res) => {
    try {
        const job = await Job.findById(req.params.id);

        if (!job) {
            return res.status(404).json({ message: 'Job not found' });
        }

        if (job.postedBy.toString() !== req.company._id.toString()) {
            return res.status(403).json({ message: 'Not authorized to view this job' });
        }

        res.json(job);
    } catch (error) {
        console.error('Error in getJobById:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Update job
// @route   PATCH /api/recruiter/jobs/:id
// @access  Private (Recruiter)
const updateJob = async (req, res) => {
    try {
        const job = await Job.findById(req.params.id);

        if (!job) {
            return res.status(404).json({ message: 'Job not found' });
        }

        if (job.postedBy.toString() !== req.company._id.toString()) {
            return res.status(403).json({ message: 'Not authorized to update this job' });
        }

        const updatedJob = await Job.findByIdAndUpdate(
            req.params.id,
            { $set: req.body },
            { new: true, runValidators: true }
        );

        res.json(updatedJob);
    } catch (error) {
        console.error('Error in updateJob:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Change job status
// @route   PATCH /api/recruiter/jobs/:id/status
// @access  Private (Recruiter)
const updateJobStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const job = await Job.findById(req.params.id);

        if (!job) {
            return res.status(404).json({ message: 'Job not found' });
        }

        if (job.postedBy.toString() !== req.company._id.toString()) {
            return res.status(403).json({ message: 'Not authorized to update this job' });
        }

        job.status = status;
        await job.save();

        res.json({ message: 'Job status updated', job });
    } catch (error) {
        console.error('Error in updateJobStatus:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Delete job
// @route   DELETE /api/recruiter/jobs/:id
// @access  Private (Recruiter)
const deleteJob = async (req, res) => {
    try {
        const job = await Job.findById(req.params.id);

        if (!job) {
            return res.status(404).json({ message: 'Job not found' });
        }

        if (job.postedBy.toString() !== req.company._id.toString()) {
            return res.status(403).json({ message: 'Not authorized to delete this job' });
        }

        if (job.applicationsCount > 0) {
            return res.status(400).json({ message: 'Cannot delete a job with applications. Please close it instead.' });
        }

        await job.deleteOne();

        res.json({ message: 'Job deleted successfully' });
    } catch (error) {
        console.error('Error in deleteJob:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Get job applicants
// @route   GET /api/recruiter/jobs/:id/applicants
// @access  Private (Recruiter)
const getJobApplicants = async (req, res) => {
    try {
        const job = await Job.findById(req.params.id);

        if (!job) {
            return res.status(404).json({ message: 'Job not found' });
        }

        if (job.postedBy.toString() !== req.company._id.toString()) {
            return res.status(403).json({ message: 'Not authorized' });
        }

        const applicants = await Application.find({ job: req.params.id })
            .populate('candidate', 'name email phone location avatar skills')
            .sort({ createdAt: -1 });

        res.json(applicants);
    } catch (error) {
        console.error('Error in getJobApplicants:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Update applicant status
// @route   PATCH /api/recruiter/applicants/:applicationId/status
// @access  Private (Recruiter)
const updateApplicantStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const application = await Application.findById(req.params.applicationId).populate('job');

        if (!application) {
            return res.status(404).json({ message: 'Application not found' });
        }

        if (application.job.postedBy.toString() !== req.company._id.toString()) {
            return res.status(403).json({ message: 'Not authorized' });
        }

        application.status = status;
        await application.save();

        res.json({ message: 'Applicant status updated', application });
    } catch (error) {
        console.error('Error in updateApplicantStatus:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

module.exports = {
    createJob,
    getRecruiterJobs,
    getJobById,
    updateJob,
    updateJobStatus,
    deleteJob,
    getJobApplicants,
    updateApplicantStatus
};

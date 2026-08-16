const Job = require('../models/Job');
const Application = require('../models/Application');
<<<<<<< HEAD
const Company = require('../models/Company');
const notify = require('../utils/notify');

// @desc    Get all active jobs with search & filters
// @route   GET /api/jobs?keyword=&location=&type=&minSalary=&maxSalary=&company=&skills=&page=&limit=&sort=
// @access  Public
const getActiveJobs = async (req, res) => {
    try {
        const {
            keyword,
            location,
            type,
            minSalary,
            maxSalary,
            company,
            skills,
            page = 1,
            limit = 10,
            sort = '-createdAt',
        } = req.query;

        const query = { status: 'Open' };

        if (keyword) {
            query.$or = [
                { title: { $regex: keyword, $options: 'i' } },
                { description: { $regex: keyword, $options: 'i' } },
                { requirements: { $regex: keyword, $options: 'i' } },
            ];
        }

        if (location) {
            query.location = { $regex: location, $options: 'i' };
        }

        if (type) {
            query.type = type;
        }

        if (skills) {
            const skillList = Array.isArray(skills) ? skills : skills.split(',').map(s => s.trim());
            query.requirements = { $in: skillList.map(s => new RegExp(s, 'i')) };
        }

        if (minSalary || maxSalary) {
            if (minSalary) query['salaryRange.max'] = { $gte: Number(minSalary) };
            if (maxSalary) {
                query['salaryRange.min'] = { ...(query['salaryRange.min'] || {}), $lte: Number(maxSalary) };
            }
        }

        if (company) {
            const companies = await Company.find({ name: { $regex: company, $options: 'i' } }).select('_id');
            query.company = { $in: companies.map(c => c._id) };
        }

        const pageNum = Math.max(parseInt(page, 10) || 1, 1);
        const limitNum = Math.min(Math.max(parseInt(limit, 10) || 10, 1), 50);

        const [jobs, total] = await Promise.all([
            Job.find(query)
                .populate('company', 'name location logo')
                .sort(sort)
                .skip((pageNum - 1) * limitNum)
                .limit(limitNum),
            Job.countDocuments(query),
        ]);

        res.json({
            jobs,
            page: pageNum,
            totalPages: Math.ceil(total / limitNum),
            totalResults: total,
        });
=======

// @desc    Get all active jobs
// @route   GET /api/jobs
// @access  Public
const getActiveJobs = async (req, res) => {
    try {
        const jobs = await Job.find({ status: 'Open' }).populate('company', 'name location logo');
        res.json(jobs);
>>>>>>> origin/vedi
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
<<<<<<< HEAD
        const { resumeId } = req.body;
=======
        const { resumeId } = req.body; // Expecting resume ObjectId
>>>>>>> origin/vedi

        const job = await Job.findById(req.params.id);
        if (!job) {
            return res.status(404).json({ message: 'Job not found' });
        }

<<<<<<< HEAD
=======
        // Check if already applied
>>>>>>> origin/vedi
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

<<<<<<< HEAD
        job.applicants.push(application._id);
        await job.save();

        await notify({
            recipient: job.recruiter,
            message: `New application received for "${job.title}"`,
            type: 'Info',
            actionUrl: `/recruiter/jobs/${job._id}/applicants`,
        });

=======
        // Add to job applicants
        job.applicants.push(application._id);
        await job.save();

>>>>>>> origin/vedi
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
<<<<<<< HEAD
};
=======
};
>>>>>>> origin/vedi

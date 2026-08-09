const Job = require('../models/Job');
const Application = require('../models/Application');

// @desc    Get all active jobs
// @route   GET /api/jobs
// @access  Public
const getActiveJobs = async (req, res) => {
    try {
        const jobs = await Job.find({ status: 'open' }).populate('postedBy', 'name location logo');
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
        const job = await Job.findById(req.params.id).populate('postedBy', 'name description location website logo');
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

// Configure AI Service URL explicitly to prevent .env path issues
const axios = require('axios');
const AI_SERVICE_URL = process.env.AI_SERVICE_URL && !process.env.AI_SERVICE_URL.endsWith('/advanced') 
    ? process.env.AI_SERVICE_URL + '/advanced' 
    : 'http://localhost:8000/api/advanced';

// @desc    Get recommended jobs for a candidate
// @route   GET /api/jobs/recommendations
// @access  Private (Candidate)
const getRecommendedJobs = async (req, res) => {
    try {
        const candidateSkills = req.user.skills || [];
        const candidateExperience = req.user.experience?.map(e => e.description).join(' ') || '';
        const jobs = await Job.find({ status: 'open' }).populate('postedBy', 'name location logo');

        if (jobs.length === 0) {
            return res.json([]);
        }

        if (candidateSkills.length === 0 && !candidateExperience) {
            // Fallback: return recent jobs
            return res.json(jobs.slice(0, 5));
        }

        const jobListings = jobs.map(j => ({
            id: j._id.toString(),
            title: j.title,
            description: j.description,
            requirements: j.requirements
        }));

        const payload = {
            candidate_skills: candidateSkills,
            candidate_experience: candidateExperience,
            job_listings: jobListings
        };

        try {
            const aiResponse = await axios.post(`${AI_SERVICE_URL}/match-jobs`, payload);
            const matches = aiResponse.data.matches || [];
            
            // Reconstruct the response with actual Job objects
            const recommendedJobs = matches.map(match => {
                const jobObj = jobs.find(j => j._id.toString() === match.job_id);
                // We inject the score for UI to use
                return { ...jobObj.toObject(), matchScore: match.match_score };
            }).filter(j => j !== null);

            res.json(recommendedJobs.length > 0 ? recommendedJobs : jobs.slice(0, 5));
        } catch (aiError) {
            console.error('AI Matching failed, falling back to basic matching:', aiError.message);
            // Fallback
            res.json(jobs.slice(0, 5));
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

module.exports = {
    getActiveJobs,
    getJobById,
    applyForJob,
    getRecommendedJobs
};

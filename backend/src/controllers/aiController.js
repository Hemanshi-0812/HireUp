const Application = require('../models/Application');
const AIReport = require('../models/AIReport');
const axios = require('axios');

// Configure AI Service URL explicitly to prevent .env path issues
const AI_SERVICE_URL = process.env.AI_SERVICE_URL && !process.env.AI_SERVICE_URL.endsWith('/advanced') 
    ? process.env.AI_SERVICE_URL 
    : 'http://localhost:8000/api';

// @desc    Trigger AI Analysis for an application
// @route   POST /api/ai/analyze/:applicationId
// @access  Private (Recruiter)
const analyzeApplication = async (req, res) => {
    try {
        const application = await Application.findById(req.params.applicationId).populate('job');
        
        if (!application) {
            return res.status(404).json({ message: 'Application not found' });
        }

        // Verify Recruiter owns the job
        if (application.job.recruiter.toString() !== req.user.id.toString()) {
            return res.status(401).json({ message: 'Not authorized' });
        }

        // Send request to Python AI Service
        const payload = {
            application_id: application._id.toString(),
            job_id: application.job._id.toString(),
            resume_id: application.resume.toString(),
            candidate_id: application.candidate.toString()
        };

        const response = await axios.post(`${AI_SERVICE_URL}/analyze`, payload);

        res.json({ message: 'Analysis complete', data: response.data });
    } catch (error) {
        console.error(error);
        if (error.response) {
            return res.status(error.response.status).json({ message: error.response.data });
        }
        res.status(500).json({ message: 'AI Service Error' });
    }
};

// @desc    Get AI Report for an application
// @route   GET /api/ai/reports/:applicationId
// @access  Private (Recruiter / Candidate)
const getReport = async (req, res) => {
    try {
        const report = await AIReport.findOne({ applicationId: req.params.applicationId });
        
        if (!report) {
            return res.status(404).json({ message: 'AI Report not found for this application' });
        }

        // Add authorization logic if needed (e.g., only candidate or recruiter of the job can view)
        
        res.json(report);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Get all AI Reports for a candidate
// @route   GET /api/ai/reports
// @access  Private (Candidate)
const getMyReports = async (req, res) => {
    try {
        const reports = await AIReport.find({ candidateId: req.user.id })
            .populate('jobId', 'title company')
            .sort('-createdAt');
            
        res.json(reports);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Get AI Career Advice
// @route   POST /api/ai/career-advice
// @access  Private (Candidate)
const getCareerAdvice = async (req, res) => {
    try {
        const { query } = req.body;
        const user = req.user;
        
        const payload = {
            query: query || "What should I focus on next?",
            skills: user.skills || [],
            experience: user.experience?.map(e => e.title || e.position).join(', ') || "",
            education: user.education?.map(e => e.degree).join(', ') || ""
        };

        const response = await axios.post(`${AI_SERVICE_URL}/advanced/career-advice`, payload);
        res.json(response.data);
    } catch (error) {
        console.error('Career advice error:', error.message);
        res.status(500).json({ message: 'Failed to get career advice' });
    }
};

// @desc    Review Resume
// @route   POST /api/ai/review-resume
// @access  Private (Candidate)
const reviewResume = async (req, res) => {
    try {
        const { resume_text, job_description } = req.body;
        const response = await axios.post(`${AI_SERVICE_URL}/advanced/review-resume`, {
            resume_text,
            job_description: job_description || "Software Engineer"
        });
        res.json(response.data);
    } catch (error) {
        console.error('Resume review error:', error.message);
        res.status(500).json({ message: 'Failed to review resume' });
    }
};

// @desc    Generate Interview Prep
// @route   POST /api/ai/interview-prep
// @access  Private (Candidate)
const interviewPrep = async (req, res) => {
    try {
        const { resume_text, job_description } = req.body;
        const response = await axios.post(`${AI_SERVICE_URL}/advanced/interview-prep`, {
            resume_text,
            job_description: job_description || "Software Engineer"
        });
        res.json(response.data);
    } catch (error) {
        console.error('Interview prep error:', error.message);
        res.status(500).json({ message: 'Failed to generate interview prep' });
    }
};

module.exports = {
    analyzeApplication,
    getReport,
    getMyReports,
    getCareerAdvice,
    reviewResume,
    interviewPrep
};

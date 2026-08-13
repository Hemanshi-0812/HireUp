const Application = require('../models/Application');
const AIReport = require('../models/AIReport');
const axios = require('axios');

// Configure AI Service URL
const AI_SERVICE_URL = process.env.AI_SERVICE_URL || 'http://localhost:8000/api';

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
// @access  Private (Recruiter / Candidate / Admin — only if they're party to it)
const getReport = async (req, res) => {
    try {
        const report = await AIReport.findOne({ applicationId: req.params.applicationId })
            .populate({ path: 'applicationId', populate: { path: 'job' } });

        if (!report) {
            return res.status(404).json({ message: 'AI Report not found for this application' });
        }

        const application = report.applicationId;
        const isOwner = application.candidate?.toString() === req.user.id.toString();
        const isJobRecruiter = application.job?.recruiter?.toString() === req.user.id.toString();
        const isAdmin = req.user.role === 'Admin';

        if (!isOwner && !isJobRecruiter && !isAdmin) {
            return res.status(401).json({ message: 'Not authorized to view this report' });
        }

        res.json(report);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

module.exports = {
    analyzeApplication,
    getReport
};
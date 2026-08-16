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

<<<<<<< HEAD
// @desc    Generate AI Job Description
// @route   POST /api/ai/generate-jd
// @access  Private (Recruiter)
const generateJobDescription = async (req, res) => {
    try {
        const { title, skills, experienceLevel, companyName, department } = req.body;

        if (!title) {
            return res.status(400).json({ message: 'Job title is required' });
        }

        const skillList = Array.isArray(skills) ? skills.join(', ') : (skills || 'General industry skills');
        const level = experienceLevel || 'Mid-Level';
        const company = companyName || 'Our Company';

        try {
            // Attempt to fetch from AI Service / Gemini API
            const response = await axios.post(`${AI_SERVICE_URL}/generate-jd`, {
                title,
                requirements: skillList,
                company_info: company,
            }, { timeout: 3000 });

            if (response.data && response.data.job_description) {
                return res.json({ jobDescription: response.data.job_description });
            }
        } catch (err) {
            // Fall back to intelligent template generator
            console.warn('AI service JD generation failed, using fallback template:', err.message);
        }

        const generatedJD = `## About ${company}
At ${company}, we are driving innovation and excellence in our industry. We are seeking a passionate and driven **${title}** (${level}) to join our dynamic team${department ? ` in the ${department} department` : ''}.

## Role Summary
As a **${title}**, you will take ownership of key technical initiatives, collaborate with cross-functional teams, and deliver impactful solutions that advance our core products and client outcomes.

## Key Responsibilities
- Architect, develop, and maintain high-performance software solutions aligned with business goals.
- Collaborate closely with product managers, designers, and engineering leadership.
- Participate in code reviews, technical discussions, and continuous integration workflows.
- Apply industry best practices using **${skillList}**.
- Mentor junior team members and foster a collaborative continuous learning environment.

## Required Skills & Qualifications
- Proven experience as a **${title}** or similar software engineering role.
- Strong proficiency in **${skillList}**.
- Solid understanding of software architecture, data structures, and API development.
- Excellent problem-solving skills, communication, and team-player mindset.
- Bachelor's degree in Computer Science, Information Technology, or equivalent practical experience.

## Benefits & Perks
- Competitive salary and performance-based bonuses.
- Comprehensive health, vision, and dental insurance.
- Flexible work hours and remote/hybrid work options.
- Professional development budget and learning stipends.`;

        res.json({ jobDescription: generatedJD });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error generating Job Description' });
    }
};

module.exports = {
    analyzeApplication,
    getReport,
    generateJobDescription
=======
module.exports = {
    analyzeApplication,
    getReport
>>>>>>> origin/vedi
};

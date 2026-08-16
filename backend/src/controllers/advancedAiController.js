const axios = require('axios');

<<<<<<< HEAD
// NOTE: process.env.AI_SERVICE_URL points at the AI service's root API path
// (e.g. http://localhost:8000/api) and is shared with aiController. The
// FastAPI service mounts these "advanced" routes under /api/advanced, so we
// derive that from the same root rather than relying on a separately
// defaulted env var (which the shared env var would silently override).
const AI_SERVICE_ROOT = process.env.AI_SERVICE_URL || 'http://localhost:8000/api';
const AI_SERVICE_URL = `${AI_SERVICE_ROOT.replace(/\/$/, '')}/advanced`;
=======
const AI_SERVICE_URL = process.env.AI_SERVICE_URL || 'http://localhost:8000/api/advanced';
>>>>>>> origin/vedi

const proxyToAiService = async (req, res, endpoint) => {
    try {
        const response = await axios.post(`${AI_SERVICE_URL}${endpoint}`, req.body);
        res.json(response.data);
    } catch (error) {
        console.error(`Error communicating with AI Service (${endpoint}):`, error);
        if (error.response) {
            return res.status(error.response.status).json(error.response.data);
        }
        res.status(500).json({ message: 'AI Service Error' });
    }
};

// @desc    Review Resume
// @route   POST /api/advanced-ai/review-resume
const reviewResume = (req, res) => proxyToAiService(req, res, '/review-resume');

// @desc    Interview Prep
// @route   POST /api/advanced-ai/interview-prep
const interviewPrep = (req, res) => proxyToAiService(req, res, '/interview-prep');

// @desc    Career Advice Chatbot
// @route   POST /api/advanced-ai/career-advice
const careerAdvice = (req, res) => proxyToAiService(req, res, '/career-advice');

// @desc    Recommend Certifications
// @route   POST /api/advanced-ai/recommend-certs
const recommendCerts = (req, res) => proxyToAiService(req, res, '/recommend-certs');

// @desc    Generate Job Description
// @route   POST /api/advanced-ai/generate-jd
const generateJd = (req, res) => proxyToAiService(req, res, '/generate-jd');

// @desc    Analyze GitHub Profile
// @route   POST /api/advanced-ai/analyze-github
const analyzeGithub = (req, res) => proxyToAiService(req, res, '/analyze-github');

// @desc    Analyze Portfolio
// @route   POST /api/advanced-ai/analyze-portfolio
const analyzePortfolio = (req, res) => proxyToAiService(req, res, '/analyze-portfolio');

module.exports = {
    reviewResume,
    interviewPrep,
    careerAdvice,
    recommendCerts,
    generateJd,
    analyzeGithub,
    analyzePortfolio
};

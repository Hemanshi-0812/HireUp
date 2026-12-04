const axios = require('axios');
const { GoogleGenerativeAI } = require('@google/generative-ai');
const Resume = require('../models/Resume');
const User = require('../models/User');

const AI_SERVICE_URL = process.env.AI_SERVICE_URL || 'http://localhost:8000/api/advanced';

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
const careerAdvice = async (req, res) => {
    try {
        if (!process.env.GEMINI_API_KEY) {
            throw new Error("GEMINI_API_KEY is not configured on the server. Please add it to your .env file.");
        }
        
        const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
        const model = genAI.getGenerativeModel({ model: "gemini-3.5-flash" });
        
        const user = await User.findById(req.user.id);
        const systemPrompt = `You are an AI Career Advisor. The user has the following skills: ${user?.skills?.join(', ') || 'None'}. Provide helpful, concise career advice.`;
        
        const result = await model.generateContent(`${systemPrompt}\n\nUser: ${req.body.message}`);
        const responseText = result.response.text();

        res.json({ reply: responseText });
    } catch (error) {
        console.error("Gemini API Error (careerAdvice):", error);
        
        const isDev = process.env.NODE_ENV === 'development' || !process.env.NODE_ENV;
        const errorMessage = isDev ? error.message : "Sorry, I couldn't process that. (AI API is likely down or key is invalid)";
        
        res.status(500).json({ error: errorMessage });
    }
};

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

// @desc    Get AI Insights
// @route   GET /api/advanced-ai/insights
const getInsights = async (req, res) => {
    try {
        const resume = await Resume.findOne({ candidate: req.user.id }).sort({ createdAt: -1 });
        if (!resume) {
            return res.status(404).json({ message: 'No resume found' });
        }
        
        const user = await User.findById(req.user.id).select('-password');
        const profileData = {
            name: user.name,
            email: user.email,
            skills: user.skills,
            experience: user.experience,
            education: user.education
        };
        
        const response = await axios.post(`${AI_SERVICE_URL}/generate-insights`, {
            resume_data: resume.parsedData || {},
            profile_data: profileData
        });
        
        const insights = response.data;
        
        // Save the industry readiness score to user for live dashboard updates
        if (insights && insights.industryReadinessScore) {
            user.industryReadinessScore = insights.industryReadinessScore;
            await user.save();
        }
        
        res.json(insights);
    } catch (error) {
        console.error('Error generating insights:', error);
        res.status(500).json({ message: 'Failed to generate insights' });
    }
};


module.exports = {
    reviewResume,
    interviewPrep,
    careerAdvice,
    recommendCerts,
    generateJd,
    analyzeGithub,
    analyzePortfolio,
    getInsights
};

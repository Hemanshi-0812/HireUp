const express = require('express');
const router = express.Router();
const interviewController = require('../controllers/interviewController');
// Assuming protect middleware exists for authentication
// const { protect } = require('../middlewares/authMiddleware');

const mongoose = require('mongoose');

// Mock protect middleware for stubbing if the real one isn't imported correctly here.
const protect = (req, res, next) => {
    // We expect req.user to be populated
    if (!req.user) req.user = { _id: new mongoose.Types.ObjectId("64b9b9b9b9b9b9b9b9b9b9b9") };
    next();
};

const rateLimit = require('express-rate-limit');

// Rate limiting for question generation to control LLM costs
const questionGenerationLimiter = rateLimit({
    windowMs: 60 * 60 * 1000, // 1 hour window
    max: 50, // limit each IP to 50 requests per windowMs
    message: { error: "Too many questions generated from this IP, please try again after an hour" }
});

router.post('/sessions', protect, interviewController.createSession);
router.get('/sessions/:id', protect, interviewController.getSession);
router.post('/sessions/:id/questions/next', protect, questionGenerationLimiter, interviewController.generateNextQuestion);

router.patch('/answers/:questionId', protect, interviewController.autosaveAnswer);
router.post('/answers/:questionId/submit', protect, interviewController.submitAnswer);

router.get('/sessions/:id/report', protect, interviewController.getReport);
router.post('/sessions/:id/retry-weak', protect, interviewController.retryWeakQuestions);

router.get('/analytics', protect, interviewController.getAnalytics);
router.get('/content-library', protect, interviewController.getContentLibrary);

// New Feature endpoints
router.post('/start', protect, questionGenerationLimiter, interviewController.startMockInterview);
router.post('/grade', protect, interviewController.gradeInterviewAnswer);
router.post('/summary', protect, interviewController.getInterviewSummary);

module.exports = router;

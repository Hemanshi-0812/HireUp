const express = require('express');
const router = express.Router();
const { 
    analyzeApplication, 
    getReport, 
    getMyReports,
    getCareerAdvice,
    reviewResume,
    interviewPrep
} = require('../controllers/aiController');
const { protect, authorize } = require('../middlewares/authMiddleware');

router.use(protect);

router.route('/reports/my')
    .get(authorize('Candidate'), getMyReports);

router.route('/analyze/:applicationId')
    .post(authorize('Recruiter', 'Admin'), analyzeApplication);

router.route('/reports/:applicationId')
    .get(getReport);

// Advanced AI Interactive Routes
router.route('/career-advice')
    .post(authorize('Candidate'), getCareerAdvice);

router.route('/review-resume')
    .post(authorize('Candidate'), reviewResume);

router.route('/interview-prep')
    .post(authorize('Candidate'), interviewPrep);

module.exports = router;

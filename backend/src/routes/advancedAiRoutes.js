const express = require('express');
const router = express.Router();
const {
    reviewResume,
    interviewPrep,
    careerAdvice,
    recommendCerts,
    generateJd,
    analyzeGithub,
    analyzePortfolio
} = require('../controllers/advancedAiController');
const { protect, authorize } = require('../middlewares/authMiddleware');

router.use(protect);

router.post('/review-resume', authorize('Candidate'), reviewResume);
router.post('/interview-prep', authorize('Candidate', 'Recruiter'), interviewPrep);
router.post('/career-advice', authorize('Candidate'), careerAdvice);
router.post('/recommend-certs', authorize('Candidate'), recommendCerts);
router.post('/generate-jd', authorize('Recruiter'), generateJd);
router.post('/analyze-github', authorize('Candidate', 'Recruiter'), analyzeGithub);
router.post('/analyze-portfolio', authorize('Candidate', 'Recruiter'), analyzePortfolio);

module.exports = router;

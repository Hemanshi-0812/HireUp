const express = require('express');
const router = express.Router();
const { getJobById, applyForJob, getRecommendedJobs } = require('../controllers/jobController');
const { searchJobs } = require('../controllers/jobSearchController');
const { protect, authorize } = require('../middlewares/authMiddleware');

router.route('/recommendations')
    .get(protect, authorize('Candidate'), getRecommendedJobs);

router.route('/')
    .get(searchJobs);

router.route('/:id')
    .get(getJobById);

router.route('/:id/apply')
    .post(protect, authorize('Candidate'), applyForJob);

module.exports = router;

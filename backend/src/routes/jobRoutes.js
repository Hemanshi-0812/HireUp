const express = require('express');
const router = express.Router();
const { getActiveJobs, getJobById, applyForJob } = require('../controllers/jobController');
const { protect, authorize } = require('../middlewares/authMiddleware');

router.route('/')
    .get(getActiveJobs);

router.route('/:id')
    .get(getJobById);

router.route('/:id/apply')
    .post(protect, authorize('Candidate'), applyForJob);

module.exports = router;

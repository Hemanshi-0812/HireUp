const express = require('express');
const router = express.Router();
const { analyzeApplication, getReport } = require('../controllers/aiController');
const { protect, authorize } = require('../middlewares/authMiddleware');

router.use(protect);

router.route('/analyze/:applicationId')
    .post(authorize('Recruiter', 'Admin'), analyzeApplication);

router.route('/reports/:applicationId')
    .get(getReport);

module.exports = router;

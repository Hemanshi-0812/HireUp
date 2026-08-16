const express = require('express');
const router = express.Router();
<<<<<<< HEAD
const { analyzeApplication, getReport, generateJobDescription } = require('../controllers/aiController');
=======
const { analyzeApplication, getReport } = require('../controllers/aiController');
>>>>>>> origin/vedi
const { protect, authorize } = require('../middlewares/authMiddleware');

router.use(protect);

<<<<<<< HEAD
router.route('/generate-jd')
    .post(authorize('Recruiter', 'Admin'), generateJobDescription);

=======
>>>>>>> origin/vedi
router.route('/analyze/:applicationId')
    .post(authorize('Recruiter', 'Admin'), analyzeApplication);

router.route('/reports/:applicationId')
    .get(getReport);

module.exports = router;

const express = require('express');
const router = express.Router();
const { updateProfile, getProfile, saveJob, getApplicationHistory } = require('../controllers/candidateController');
<<<<<<< HEAD
const { getCandidateInterviews } = require('../controllers/interviewController');
=======
>>>>>>> origin/vedi
const { protect, authorize } = require('../middlewares/authMiddleware');

router.use(protect);
router.use(authorize('Candidate'));

router.route('/profile')
    .get(getProfile)
    .put(updateProfile);

router.route('/saved-jobs/:id')
    .post(saveJob);

router.route('/applications')
    .get(getApplicationHistory);

<<<<<<< HEAD
router.route('/interviews')
    .get(getCandidateInterviews);

module.exports = router;
=======
module.exports = router;
>>>>>>> origin/vedi

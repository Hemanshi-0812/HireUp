const express = require('express');
const router = express.Router();
const { 
    updateProfile, getProfile, saveJob, getApplicationHistory, getDashboardStats, 
    getTimeline, getUpcomingInterviews, getLeaderboard, updateSettings, 
    autoFillProfile, extractAndSaveSkills, compareSkills 
} = require('../controllers/candidateController');
const { protect, authorize } = require('../middlewares/authMiddleware');

router.use(protect);
router.use(authorize('Candidate'));

router.route('/profile')
    .get(getProfile)
    .put(updateProfile);

router.route('/profile/auto-fill')
    .put(autoFillProfile);

router.route('/skills/extract')
    .post(extractAndSaveSkills);

router.route('/skills/compare')
    .post(compareSkills);

router.route('/saved-jobs/:id')
    .post(saveJob);

router.route('/applications')
    .get(getApplicationHistory);

router.route('/dashboard-stats')
    .get(getDashboardStats);

router.route('/timeline')
    .get(getTimeline);

router.route('/upcoming-interviews')
    .get(getUpcomingInterviews);

router.route('/leaderboard')
    .get(getLeaderboard);

router.route('/settings')
    .put(updateSettings);

module.exports = router;

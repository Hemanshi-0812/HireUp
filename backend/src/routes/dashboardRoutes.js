const express = require('express');
const { getCandidateDashboardData, getDashboardScores } = require('../controllers/dashboardController');
const { protect } = require('../middlewares/authMiddleware');

const router = express.Router();

router.get('/candidate', protect, getCandidateDashboardData);
router.get('/scores', protect, getDashboardScores);

module.exports = router;

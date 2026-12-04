const express = require('express');
const router = express.Router();
const { getDashboardStats } = require('../controllers/recruiterDashboardController');
const { verifyRecruiter } = require('../middlewares/verifyRecruiter');

router.use(verifyRecruiter);

router.get('/stats', getDashboardStats);

module.exports = router;

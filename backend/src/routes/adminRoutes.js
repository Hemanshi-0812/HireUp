const express = require('express');
const router = express.Router();
const { 
    getUsers, 
    deleteUser, 
    getJobs, 
    deleteJob, 
    getCompanies, 
    getDashboardAnalytics,
    getReports,
    getPendingRecruiters,
    approveRecruiter,
    rejectRecruiter
} = require('../controllers/adminController');
const { protect, authorize } = require('../middlewares/authMiddleware');

router.use(protect);
router.use(authorize('Admin'));

router.route('/pending-recruiters')
    .get(getPendingRecruiters);

router.route('/approve-recruiter/:id')
    .put(approveRecruiter);

router.route('/reject-recruiter/:id')
    .put(rejectRecruiter);

router.route('/users')
    .get(getUsers);

router.route('/users/:id')
    .delete(deleteUser);

router.route('/jobs')
    .get(getJobs);

router.route('/jobs/:id')
    .delete(deleteJob);

router.route('/companies')
    .get(getCompanies);

router.route('/analytics')
    .get(getDashboardAnalytics);

router.route('/reports')
    .get(getReports);

module.exports = router;

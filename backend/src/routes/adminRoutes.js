const express = require('express');
const router = express.Router();
const { 
    getUsers, 
    deleteUser, 
    getJobs, 
    deleteJob, 
    getCompanies, 
    getDashboardAnalytics,
<<<<<<< HEAD
    getReports,
    getPendingRecruiters,
    approveRecruiter,
    rejectRecruiter
=======
    getReports
>>>>>>> origin/vedi
} = require('../controllers/adminController');
const { protect, authorize } = require('../middlewares/authMiddleware');

router.use(protect);
router.use(authorize('Admin'));

<<<<<<< HEAD
router.route('/pending-recruiters')
    .get(getPendingRecruiters);

router.route('/approve-recruiter/:id')
    .put(approveRecruiter);

router.route('/reject-recruiter/:id')
    .put(rejectRecruiter);

=======
>>>>>>> origin/vedi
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

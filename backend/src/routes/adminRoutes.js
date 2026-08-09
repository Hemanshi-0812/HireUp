const express = require('express');
const router = express.Router();
const { 
    getUsers, 
    deleteUser, 
    getJobs, 
    deleteJob, 
    getCompanies, 
    getDashboardAnalytics,
    getReports
} = require('../controllers/adminController');
const { verifyAdmin } = require('../middlewares/verifyAdmin');
const { 
    getAllCompanies, 
    getCompanyById, 
    approveCompany, 
    rejectCompany, 
    suspendCompany, 
    deleteCompany: deleteAdminCompany 
} = require('../controllers/adminCompanyController');

router.use(verifyAdmin);

router.route('/users')
    .get(getUsers);

router.route('/users/:id')
    .delete(deleteUser);

router.route('/jobs')
    .get(getJobs);

router.route('/jobs/:id')
    .delete(deleteJob);

router.route('/companies')
    .get(getAllCompanies);

router.route('/companies/:id')
    .get(getCompanyById)
    .delete(deleteAdminCompany);

router.route('/companies/:id/approve')
    .patch(approveCompany);

router.route('/companies/:id/reject')
    .patch(rejectCompany);

router.route('/companies/:id/suspend')
    .patch(suspendCompany);

router.route('/analytics')
    .get(getDashboardAnalytics);

router.route('/reports')
    .get(getReports);

module.exports = router;

const express = require('express');
const router = express.Router();
const {
    getUsers, createUser, updateUser, deleteUser,
    getJobs, createJob, updateJob, deleteJob,
    getCompanies, getCompanyRecruiters, createCompany, updateCompany, deleteCompany,
    uploadCompanyLogo,
    getDashboardAnalytics,
    getReports,
    globalSearch,
    getApplications, updateApplicationStatus, deleteApplication,
    getCandidates
} = require('../controllers/adminController');
const { protect, authorize } = require('../middlewares/authMiddleware');
const cacheMiddleware = require('../middlewares/cacheMiddleware');
const { uploadImage } = require('../middlewares/uploadMiddleware');

router.use(protect);
router.use(authorize('Admin'));

router.route('/users')
    .get(getUsers)
    .post(createUser);

router.route('/users/:id')
    .put(updateUser)
    .delete(deleteUser);

router.route('/jobs')
    .get(getJobs)
    .post(createJob);

router.route('/jobs/:id')
    .put(updateJob)
    .delete(deleteJob);

router.route('/companies')
    .get(getCompanies)
    .post(createCompany);

router.route('/companies/:id')
    .put(updateCompany)
    .delete(deleteCompany);

router.route('/companies/:id/recruiters')
    .get(getCompanyRecruiters);

router.route('/companies/:id/logo')
    .post(uploadImage.single('logo'), uploadCompanyLogo);

router.route('/analytics')
    .get(cacheMiddleware, getDashboardAnalytics);

router.route('/reports')
    .get(cacheMiddleware, getReports);

router.route('/search')
    .get(globalSearch);

router.route('/applications')
    .get(getApplications);

router.route('/applications/:id')
    .put(updateApplicationStatus)
    .delete(deleteApplication);

router.route('/candidates')
    .get(getCandidates);

module.exports = router;
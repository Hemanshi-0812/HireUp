const express = require('express');
const router = express.Router();
const { 
    updateCompanyProfile, 
    createJob, 
    getRecruiterJobs, 
    updateJob, 
    deleteJob, 
    getApplicants, 
    updateApplicationStatus,
    getDashboardStats
} = require('../controllers/recruiterController');
const { protect, authorize } = require('../middlewares/authMiddleware');

router.use(protect);
router.use(authorize('recruiter'));

router.route('/dashboard/stats')
    .get(getDashboardStats);

router.route('/profile')
    .get(updateCompanyProfile) // Can return the profile
    .post(updateCompanyProfile)
    .patch(updateCompanyProfile)
    .put(updateCompanyProfile);

router.route('/jobs')
    .post(createJob)
    .get(getRecruiterJobs);

router.route('/jobs/:id')
    .put(updateJob)
    .delete(deleteJob);

router.route('/jobs/:id/applicants')
    .get(getApplicants);

router.route('/applications/:id')
    .put(updateApplicationStatus);

module.exports = router;

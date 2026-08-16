const express = require('express');
const router = express.Router();
<<<<<<< HEAD
const {
    updateCompanyProfile,
    getCompanyProfile,
    createJob,
    getRecruiterJobs,
    updateJob,
    deleteJob,
    getApplicants,
    updateApplicationStatus,
    shortlistApplication,
    rejectApplication,
    getCandidateRecommendations,
    getDashboardStats,
} = require('../controllers/recruiterController');
const {
    scheduleInterview,
    getRecruiterInterviews,
    updateInterview,
} = require('../controllers/interviewController');
=======
const { 
    updateCompanyProfile, 
    createJob, 
    getRecruiterJobs, 
    updateJob, 
    deleteJob, 
    getApplicants, 
    updateApplicationStatus 
} = require('../controllers/recruiterController');
>>>>>>> origin/vedi
const { protect, authorize } = require('../middlewares/authMiddleware');

router.use(protect);
router.use(authorize('Recruiter'));

<<<<<<< HEAD
router.route('/dashboard')
    .get(getDashboardStats);

router.route('/company')
    .get(getCompanyProfile)
=======
router.route('/company')
>>>>>>> origin/vedi
    .post(updateCompanyProfile)
    .put(updateCompanyProfile);

router.route('/jobs')
    .post(createJob)
    .get(getRecruiterJobs);

router.route('/jobs/:id')
    .put(updateJob)
    .delete(deleteJob);

router.route('/jobs/:id/applicants')
    .get(getApplicants);

<<<<<<< HEAD
router.route('/jobs/:id/recommendations')
    .get(getCandidateRecommendations);

router.route('/applications/:id')
    .put(updateApplicationStatus);

router.route('/applications/:id/shortlist')
    .put(shortlistApplication);

router.route('/applications/:id/reject')
    .put(rejectApplication);

router.route('/interviews')
    .post(scheduleInterview)
    .get(getRecruiterInterviews);

router.route('/interviews/:id')
    .put(updateInterview);

module.exports = router;
=======
router.route('/applications/:id')
    .put(updateApplicationStatus);

module.exports = router;
>>>>>>> origin/vedi

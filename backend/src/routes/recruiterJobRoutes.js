const express = require('express');
const router = express.Router();
const {
    createJob,
    getRecruiterJobs,
    getJobById,
    updateJob,
    updateJobStatus,
    deleteJob,
    getJobApplicants,
    updateApplicantStatus
} = require('../controllers/recruiterJobController');
const { verifyRecruiter } = require('../middlewares/verifyRecruiter');

router.use(verifyRecruiter);

router.route('/')
    .post(createJob)
    .get(getRecruiterJobs);

router.route('/:id')
    .get(getJobById)
    .patch(updateJob)
    .delete(deleteJob);

router.patch('/:id/status', updateJobStatus);

router.get('/:id/applicants', getJobApplicants);

router.patch('/applicants/:applicationId/status', updateApplicantStatus);

module.exports = router;

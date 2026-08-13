const express = require('express');
const router = express.Router();
const {
  getAllInterviews,
  getInterviewById,
  createInterview,
  updateInterview,
  deleteInterview,
} = require('../controllers/InterviewController');
const { protect, authorize } = require('../middlewares/authMiddleware');

router.use(protect, authorize('Admin'));

router.route('/')
  .get(getAllInterviews)
  .post(createInterview);

router.route('/:id')
  .get(getInterviewById)
  .put(updateInterview)
  .delete(deleteInterview);

module.exports = router;

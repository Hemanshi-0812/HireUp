const express = require('express');
const router = express.Router();
const { uploadResume: upload } = require('../middlewares/uploadMiddleware');
const { uploadResume, getMyResumes, deleteResume } = require('../controllers/resumeController');
const { protect, authorize } = require('../middlewares/authMiddleware');

router.use(protect);
router.use(authorize('Candidate'));

router.route('/')
    .get(getMyResumes);

router.route('/upload')
    .post(upload.single('file'), uploadResume);

router.route('/:id')
    .delete(deleteResume);

module.exports = router;
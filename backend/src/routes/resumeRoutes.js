const express = require('express');
const router = express.Router();
const upload = require('../middlewares/uploadMiddleware');
const { 
    uploadResume, 
    getMyResumes, 
    deleteResume,
    renameResume,
    setDefaultResume,
    updatePrivacy,
    duplicateResume,
    parseResumeData
} = require('../controllers/resumeController');
const { analyzeResume, getResumeAnalysis, matchJob, improveResume } = require('../controllers/resumeAiController');
const { extractSkills, getSkills, analyzeSkillGap } = require('../controllers/skillAnalyticsController');
const { protect, authorize } = require('../middlewares/authMiddleware');

router.use(protect);
router.use(authorize('Candidate'));

router.route('/')
    .get(getMyResumes);

router.route('/upload')
    .post(upload.single('file'), uploadResume);

router.route('/:id')
    .delete(deleteResume);

router.route('/:id/rename')
    .put(renameResume);

router.route('/:id/default')
    .put(setDefaultResume);

router.route('/:id/privacy')
    .put(updatePrivacy);

router.route('/:id/duplicate')
    .post(duplicateResume);

router.route('/:id/parse')
    .post(parseResumeData);

router.route('/:id/analyze')
    .post(analyzeResume);

router.route('/:id/analysis')
    .get(getResumeAnalysis);

router.route('/:id/match-job')
    .post(matchJob);

router.route('/:id/improve')
    .post(improveResume);

router.route('/:id/skills/extract')
    .post(extractSkills);

router.route('/:id/skills')
    .get(getSkills);

router.route('/:id/skills/gap-analysis')
    .post(analyzeSkillGap);

module.exports = router;

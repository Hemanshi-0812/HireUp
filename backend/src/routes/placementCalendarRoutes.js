const express = require('express');
const router = express.Router();
const { generatePlan, getPlan, updateEntry, regeneratePlan } = require('../controllers/placementCalendarController');
const { protect } = require('../middlewares/authMiddleware');

router.use(protect);

router.post('/generate', generatePlan);
router.get('/:planId', getPlan);
router.patch('/entries/:entryId', updateEntry);
router.post('/:planId/regenerate', regeneratePlan);

module.exports = router;

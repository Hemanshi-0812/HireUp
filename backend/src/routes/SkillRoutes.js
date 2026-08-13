const express = require('express');
const router = express.Router();
const {
  getAllSkills,
  getSkillById,
  createSkill,
  updateSkill,
  deleteSkill,
} = require('../controllers/SkillController');
const { protect, authorize } = require('../middlewares/authMiddleware');

router.use(protect, authorize('Admin'));

router.route('/')
  .get(getAllSkills)
  .post(createSkill);

router.route('/:id')
  .get(getSkillById)
  .put(updateSkill)
  .delete(deleteSkill);

module.exports = router;

const Skill = require('../models/Skill');

// @desc    Get all skills (supports ?page=&limit=&search=)
// @route   GET /api/admin/skills
exports.getAllSkills = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const search = req.query.search || '';

    const filter = search
      ? { $or: [{ name: { $regex: search, $options: 'i' } }] }
      : {};

    const [items, total] = await Promise.all([
      Skill.find(filter).skip((page - 1) * limit).limit(limit).sort({ createdAt: -1 }),
      Skill.countDocuments(filter),
    ]);

    res.json({ success: true, data: items, total, page, pages: Math.ceil(total / limit) });
  } catch (err) {
    next(err);
  }
};

// @desc    Get single Skill
// @route   GET /api/admin/skills/:id
exports.getSkillById = async (req, res, next) => {
  try {
    const item = await Skill.findById(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: 'Skill not found' });
    res.json({ success: true, data: item });
  } catch (err) {
    next(err);
  }
};

// @desc    Create Skill
// @route   POST /api/admin/skills
exports.createSkill = async (req, res, next) => {
  try {
    const item = await Skill.create(req.body);
    res.status(201).json({ success: true, data: item });
  } catch (err) {
    next(err);
  }
};

// @desc    Update Skill
// @route   PUT /api/admin/skills/:id
exports.updateSkill = async (req, res, next) => {
  try {
    const item = await Skill.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!item) return res.status(404).json({ success: false, message: 'Skill not found' });
    res.json({ success: true, data: item });
  } catch (err) {
    next(err);
  }
};

// @desc    Delete Skill
// @route   DELETE /api/admin/skills/:id
exports.deleteSkill = async (req, res, next) => {
  try {
    const item = await Skill.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: 'Skill not found' });
    res.json({ success: true, message: 'Skill deleted' });
  } catch (err) {
    next(err);
  }
};

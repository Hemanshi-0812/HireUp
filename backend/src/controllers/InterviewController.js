const Interview = require('../models/Interview');

// @desc    Get all interviews (supports ?page=&limit=&search=)
// @route   GET /api/admin/interviews
exports.getAllInterviews = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const search = req.query.search || '';

    const filter = search
      ? {
          $or: [
            { mode: { $regex: search, $options: 'i' } },
            { status: { $regex: search, $options: 'i' } },
            { location: { $regex: search, $options: 'i' } },
          ],
        }
      : {};

    const [items, total] = await Promise.all([
      Interview.find(filter)
        .populate('candidate', 'name email')
        .populate('recruiter', 'name email')
        .populate('job', 'title')
        .skip((page - 1) * limit)
        .limit(limit)
        .sort({ createdAt: -1 }),
      Interview.countDocuments(filter),
    ]);

    res.json({ success: true, data: items, total, page, pages: Math.ceil(total / limit) });
  } catch (err) {
    next(err);
  }
};

// @desc    Get single Interview
// @route   GET /api/admin/interviews/:id
exports.getInterviewById = async (req, res, next) => {
  try {
    const item = await Interview.findById(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: 'Interview not found' });
    res.json({ success: true, data: item });
  } catch (err) {
    next(err);
  }
};

// @desc    Create Interview
// @route   POST /api/admin/interviews
exports.createInterview = async (req, res, next) => {
  try {
    const item = await Interview.create(req.body);
    res.status(201).json({ success: true, data: item });
  } catch (err) {
    next(err);
  }
};

// @desc    Update Interview
// @route   PUT /api/admin/interviews/:id
exports.updateInterview = async (req, res, next) => {
  try {
    const item = await Interview.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!item) return res.status(404).json({ success: false, message: 'Interview not found' });
    res.json({ success: true, data: item });
  } catch (err) {
    next(err);
  }
};

// @desc    Delete Interview
// @route   DELETE /api/admin/interviews/:id
exports.deleteInterview = async (req, res, next) => {
  try {
    const item = await Interview.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: 'Interview not found' });
    res.json({ success: true, message: 'Interview deleted' });
  } catch (err) {
    next(err);
  }
};

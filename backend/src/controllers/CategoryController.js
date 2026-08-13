const Category = require('../models/Category');

// @desc    Get all categories (supports ?page=&limit=&search=)
// @route   GET /api/admin/categories
exports.getAllCategorys = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const search = req.query.search || '';

    const filter = search
      ? { $or: [{ name: { $regex: search, $options: 'i' } }] }
      : {};

    const [items, total] = await Promise.all([
      Category.find(filter).skip((page - 1) * limit).limit(limit).sort({ createdAt: -1 }),
      Category.countDocuments(filter),
    ]);

    res.json({ success: true, data: items, total, page, pages: Math.ceil(total / limit) });
  } catch (err) {
    next(err);
  }
};

// @desc    Get single Category
// @route   GET /api/admin/categories/:id
exports.getCategoryById = async (req, res, next) => {
  try {
    const item = await Category.findById(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: 'Category not found' });
    res.json({ success: true, data: item });
  } catch (err) {
    next(err);
  }
};

// @desc    Create Category
// @route   POST /api/admin/categories
exports.createCategory = async (req, res, next) => {
  try {
    const item = await Category.create(req.body);
    res.status(201).json({ success: true, data: item });
  } catch (err) {
    next(err);
  }
};

// @desc    Update Category
// @route   PUT /api/admin/categories/:id
exports.updateCategory = async (req, res, next) => {
  try {
    const item = await Category.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!item) return res.status(404).json({ success: false, message: 'Category not found' });
    res.json({ success: true, data: item });
  } catch (err) {
    next(err);
  }
};

// @desc    Delete Category
// @route   DELETE /api/admin/categories/:id
exports.deleteCategory = async (req, res, next) => {
  try {
    const item = await Category.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: 'Category not found' });
    res.json({ success: true, message: 'Category deleted' });
  } catch (err) {
    next(err);
  }
};

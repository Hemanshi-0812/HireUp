const Location = require('../models/Location');

// @desc    Get all locations (supports ?page=&limit=&search=)
// @route   GET /api/admin/locations
exports.getAllLocations = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const search = req.query.search || '';

    const filter = search
      ? {
          $or: [
            { city: { $regex: search, $options: 'i' } },
            { state: { $regex: search, $options: 'i' } },
            { country: { $regex: search, $options: 'i' } },
          ],
        }
      : {};

    const [items, total] = await Promise.all([
      Location.find(filter).skip((page - 1) * limit).limit(limit).sort({ createdAt: -1 }),
      Location.countDocuments(filter),
    ]);

    res.json({ success: true, data: items, total, page, pages: Math.ceil(total / limit) });
  } catch (err) {
    next(err);
  }
};

// @desc    Get single Location
// @route   GET /api/admin/locations/:id
exports.getLocationById = async (req, res, next) => {
  try {
    const item = await Location.findById(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: 'Location not found' });
    res.json({ success: true, data: item });
  } catch (err) {
    next(err);
  }
};

// @desc    Create Location
// @route   POST /api/admin/locations
exports.createLocation = async (req, res, next) => {
  try {
    const item = await Location.create(req.body);
    res.status(201).json({ success: true, data: item });
  } catch (err) {
    next(err);
  }
};

// @desc    Update Location
// @route   PUT /api/admin/locations/:id
exports.updateLocation = async (req, res, next) => {
  try {
    const item = await Location.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!item) return res.status(404).json({ success: false, message: 'Location not found' });
    res.json({ success: true, data: item });
  } catch (err) {
    next(err);
  }
};

// @desc    Delete Location
// @route   DELETE /api/admin/locations/:id
exports.deleteLocation = async (req, res, next) => {
  try {
    const item = await Location.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: 'Location not found' });
    res.json({ success: true, message: 'Location deleted' });
  } catch (err) {
    next(err);
  }
};

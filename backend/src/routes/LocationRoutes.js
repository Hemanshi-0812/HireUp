const express = require('express');
const router = express.Router();
const {
  getAllLocations,
  getLocationById,
  createLocation,
  updateLocation,
  deleteLocation,
} = require('../controllers/LocationController');
const { protect, authorize } = require('../middlewares/authMiddleware');

router.use(protect, authorize('Admin'));

router.route('/')
  .get(getAllLocations)
  .post(createLocation);

router.route('/:id')
  .get(getLocationById)
  .put(updateLocation)
  .delete(deleteLocation);

module.exports = router;

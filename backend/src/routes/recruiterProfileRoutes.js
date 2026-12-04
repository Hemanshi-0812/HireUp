const express = require('express');
const router = express.Router();
const { getProfile, updateProfile } = require('../controllers/recruiterProfileController');
const { verifyRecruiter } = require('../middlewares/verifyRecruiter');

router.use(verifyRecruiter);

router.route('/')
    .get(getProfile)
    .patch(updateProfile);

module.exports = router;

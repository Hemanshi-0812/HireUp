const express = require('express');
const router = express.Router();
const { 
    updateAccountSecurity, 
    updateProfileSettings, 
    updateJobPreferences, 
    updatePrivacyControls, 
    updateNotificationPreferences 
} = require('../controllers/settingsController');
const { protect } = require('../middlewares/authMiddleware'); // Verify correct path if needed

router.use(protect); // All settings routes require auth

router.put('/account', updateAccountSecurity);
router.put('/profile', updateProfileSettings);
router.put('/job-preferences', updateJobPreferences);
router.put('/privacy', updatePrivacyControls);
router.put('/notifications', updateNotificationPreferences);

module.exports = router;

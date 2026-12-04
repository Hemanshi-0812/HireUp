const express = require('express');
const router = express.Router();
const { requestAccess, loginRecruiter, setNewPassword } = require('../controllers/recruiterAuthController');

router.post('/request-access', requestAccess);
router.post('/login', loginRecruiter);
router.post('/set-new-password', setNewPassword);

module.exports = router;

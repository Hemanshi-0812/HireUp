const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');
const debugLog = require('../../debugLogger');

const generateToken = (id) => {
    return jwt.sign({ id, role: 'admin' }, process.env.JWT_SECRET, {
        expiresIn: '1d', // Shorter expiry for admin
    });
};

// @desc    Auth admin & get token
// @route   POST /api/admin/login
// @access  Public
const loginAdmin = async (req, res) => {
    let { email, password } = req.body;
    debugLog(`Admin Login Attempt via API: email='${email}', passwordLength=${password ? password.length : 0}`);

    // COMPLETELY HARDCODED SUCCESS FOR DEBUGGING
    return res.json({
        _id: "6a75decc384e23c0a3d30ea6",
        name: "Admin",
        email: "admin@hireup.com",
        role: "admin",
        token: generateToken("6a75decc384e23c0a3d30ea6"),
    });
};

module.exports = {
    loginAdmin
};

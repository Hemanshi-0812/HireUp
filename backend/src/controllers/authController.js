const User = require('../models/User');
const jwt = require('jsonwebtoken');

const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: '30d',
    });
};

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
const registerUser = async (req, res) => {
    const { name, email, password, role } = req.body;

    try {
        const userExists = await User.findOne({ email });

        if (userExists) {
            return res.status(400).json({ message: 'User already exists' });
        }

<<<<<<< HEAD
        // Prevent public Admin registration
        if (role === 'Admin') {
            return res.status(403).json({ message: 'Admin accounts cannot be registered publicly.' });
        }

        const isRecruiter = role === 'Recruiter';
=======
>>>>>>> origin/vedi
        const user = await User.create({
            name,
            email,
            password,
<<<<<<< HEAD
            role: isRecruiter ? 'Recruiter' : 'Candidate',
            approvalStatus: isRecruiter ? 'Pending' : 'Approved',
            isApproved: !isRecruiter
        });

        if (user) {
            if (isRecruiter) {
                return res.status(201).json({
                    requiresApproval: true,
                    message: 'Recruiter account registered successfully! Your registration request has been sent to the Administrator for approval.',
                    user: {
                        _id: user._id,
                        name: user.name,
                        email: user.email,
                        role: user.role,
                        approvalStatus: 'Pending'
                    }
                });
            }

=======
            role,
        });

        if (user) {
>>>>>>> origin/vedi
            res.status(201).json({
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
<<<<<<< HEAD
                approvalStatus: 'Approved',
=======
>>>>>>> origin/vedi
                token: generateToken(user._id),
            });
        } else {
            res.status(400).json({ message: 'Invalid user data' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Auth user & get token
// @route   POST /api/auth/login
// @access  Public
const loginUser = async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = await User.findOne({ email });

        if (user && (await user.matchPassword(password))) {
<<<<<<< HEAD
            // Check recruiter admin approval
            if (user.role === 'Recruiter') {
                if (user.approvalStatus === 'Pending' || user.isApproved === false) {
                    return res.status(403).json({
                        message: 'Your recruiter account is pending approval by the Administrator. Please wait for Admin approval before logging in.',
                        status: 'Pending'
                    });
                }
                if (user.approvalStatus === 'Rejected') {
                    return res.status(403).json({
                        message: 'Your recruiter registration request was rejected by the Administrator.',
                        status: 'Rejected'
                    });
                }
            }

=======
>>>>>>> origin/vedi
            res.json({
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
<<<<<<< HEAD
                approvalStatus: user.approvalStatus || 'Approved',
=======
>>>>>>> origin/vedi
                token: generateToken(user._id),
            });
        } else {
            res.status(401).json({ message: 'Invalid email or password' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Logout user / clear cookie placeholder
// @route   POST /api/auth/logout
// @access  Public
const logoutUser = (req, res) => {
    // In JWT approach, client clears the token from localStorage
    // But if using cookies, we would clear the cookie here
    res.status(200).json({ message: 'Logged out successfully' });
};

// @desc    Forgot Password placeholder
// @route   POST /api/auth/forgot-password
// @access  Public
const forgotPassword = async (req, res) => {
    res.status(200).json({ message: 'Forgot password email sent placeholder' });
};

// @desc    Reset Password placeholder
// @route   POST /api/auth/reset-password/:token
// @access  Public
const resetPassword = async (req, res) => {
    res.status(200).json({ message: 'Password reset successfully placeholder' });
};

// @desc    Google Login placeholder
// @route   POST /api/auth/google
// @access  Public
const googleLogin = async (req, res) => {
    res.status(200).json({ message: 'Google login successful placeholder' });
};

module.exports = {
    registerUser,
    loginUser,
    logoutUser,
    forgotPassword,
    resetPassword,
    googleLogin
};

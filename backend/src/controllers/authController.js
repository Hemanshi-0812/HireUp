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

        const user = await User.create({
            name,
            email,
            password,
            role,
        });

        if (user) {
            res.status(201).json({
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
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
            res.json({
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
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

const jwt = require('jsonwebtoken');
const Company = require('../models/Company');

const generateToken = (id) => {
    return jwt.sign({ id, role: 'recruiter' }, process.env.JWT_SECRET, {
        expiresIn: '30d',
    });
};

// @desc    Request company access
// @route   POST /api/recruiter/request-access
// @access  Public
const requestAccess = async (req, res) => {
    const { name, email, contactPersonName, contactPhone, industry, companySize, website, message } = req.body;

    try {
        // Check if company already exists
        const companyExists = await Company.findOne({ email });

        if (companyExists) {
            return res.status(400).json({ message: 'Company with this email already exists or is pending.' });
        }

        const company = await Company.create({
            name,
            email,
            contactPersonName,
            contactPhone,
            industry,
            companySize,
            website,
            location: 'Not Specified', // Default, they can update later
            description: message || 'Company description pending.',
            registrationStatus: 'pending'
        });

        res.status(201).json({
            message: 'Request submitted successfully. Admin will review and provide access.'
        });
    } catch (error) {
        console.error('Error in requestAccess:', error);
        res.status(500).json({ message: 'Server error while submitting request.' });
    }
};

// @desc    Recruiter login
// @route   POST /api/recruiter/login
// @access  Public
const loginRecruiter = async (req, res) => {
    const { email, password } = req.body;

    try {
        const company = await Company.findOne({ email });

        if (!company) {
            return res.status(401).json({ message: 'Invalid email or password' });
        }

        if (company.registrationStatus !== 'approved' || !company.isActive) {
            return res.status(403).json({ message: 'Your company access has been suspended or is not approved.' });
        }

        const isMatch = await company.matchPassword(password);

        if (!isMatch) {
            return res.status(401).json({ message: 'Invalid email or password' });
        }

        if (company.mustChangePassword) {
            // Issue a temporary token specifically for resetting password
            const tempToken = jwt.sign({ id: company._id, action: 'reset_password' }, process.env.JWT_SECRET, { expiresIn: '15m' });
            return res.json({
                forcePasswordChange: true,
                tempToken,
                message: 'You must set a new password before accessing the dashboard.'
            });
        }

        res.json({
            _id: company._id,
            name: company.name,
            email: company.email,
            role: 'recruiter',
            token: generateToken(company._id),
        });
    } catch (error) {
        console.error('Error in loginRecruiter:', error);
        res.status(500).json({ message: 'Server error during login.' });
    }
};

// @desc    Set new password after first login
// @route   POST /api/recruiter/set-new-password
// @access  Public (with temp token)
const setNewPassword = async (req, res) => {
    const { tempToken, newPassword } = req.body;

    try {
        const decoded = jwt.verify(tempToken, process.env.JWT_SECRET);
        
        if (decoded.action !== 'reset_password') {
            return res.status(401).json({ message: 'Invalid token action' });
        }

        const company = await Company.findById(decoded.id);

        if (!company) {
            return res.status(404).json({ message: 'Company not found' });
        }

        // Set new password (will be hashed by pre-save hook)
        company.password = newPassword;
        company.mustChangePassword = false;
        await company.save();

        // Automatically log them in by returning full credentials
        res.json({
            _id: company._id,
            name: company.name,
            email: company.email,
            role: 'recruiter',
            token: generateToken(company._id),
            message: 'Password updated successfully. Welcome to your dashboard.'
        });

    } catch (error) {
        console.error('Error in setNewPassword:', error);
        res.status(401).json({ message: 'Invalid or expired temporary token' });
    }
};

module.exports = {
    requestAccess,
    loginRecruiter,
    setNewPassword
};

const jwt = require('jsonwebtoken');
const Company = require('../models/Company');

const verifyRecruiter = async (req, res, next) => {
    let token;

    if (
        req.headers.authorization &&
        req.headers.authorization.startsWith('Bearer')
    ) {
        try {
            token = req.headers.authorization.split(' ')[1];

            // Decode token
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            if (decoded.role !== 'recruiter') {
                return res.status(403).json({ message: 'Not authorized as a recruiter' });
            }

            // Fetch company
            const company = await Company.findById(decoded.id).select('-password');
            
            if (!company) {
                return res.status(401).json({ message: 'Company not found, authorization denied' });
            }

            // Important: Re-check status on EVERY request to lock out suspended companies immediately
            if (company.registrationStatus !== 'approved' || !company.isActive) {
                return res.status(403).json({ message: 'Your company access has been suspended or revoked. Contact admin.' });
            }

            // Attach company to request
            req.company = company;
            next();
        } catch (error) {
            console.error('Recruiter Auth Error:', error);
            res.status(401).json({ message: 'Not authorized, token failed' });
        }
    } else {
        res.status(401).json({ message: 'Not authorized, no token' });
    }
};

module.exports = { verifyRecruiter };

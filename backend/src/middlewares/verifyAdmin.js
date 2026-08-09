const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');

const verifyAdmin = async (req, res, next) => {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            token = req.headers.authorization.split(' ')[1];
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            // Important: Look up strictly in Admin collection
            const admin = await Admin.findById(decoded.id).select('-password');
            
            if (!admin || admin.role !== 'admin') {
                return res.status(403).json({ message: 'Not authorized as an admin' });
            }

            req.admin = admin; // Attach to req.admin, keeping it separate from req.user
            return next();
        } catch (error) {
            console.error(error);
            return res.status(401).json({ message: 'Not authorized, token failed' });
        }
    }

    if (!token) {
        return res.status(401).json({ message: 'Not authorized, no admin token' });
    }
};

module.exports = { verifyAdmin };

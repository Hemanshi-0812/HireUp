const Company = require('../models/Company');
const { sendEmail } = require('../services/emailService');
const generateTempPassword = require('../utils/generateTempPassword');
const sendCredentialsEmail = require('../utils/sendCredentialsEmail');

// @desc    Get all companies (Admin)
// @route   GET /api/admin/companies
// @access  Private (Admin)
const getAllCompanies = async (req, res) => {
    try {
        const { status, search, page = 1, limit = 10 } = req.query;

        let query = {};
        if (status && status !== 'all') {
            query.registrationStatus = status;
        }
        if (search) {
            query.name = { $regex: search, $options: 'i' };
        }

        const skip = (page - 1) * limit;
        const total = await Company.countDocuments(query);
        const companies = await Company.find(query)
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(parseInt(limit));

        res.json({
            companies,
            total,
            page: parseInt(page),
            pages: Math.ceil(total / limit)
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Get company by ID
// @route   GET /api/admin/companies/:id
// @access  Private (Admin)
const getCompanyById = async (req, res) => {
    try {
        const company = await Company.findById(req.params.id)
            .populate('approvedBy', 'name email');
            
        if (!company) {
            return res.status(404).json({ message: 'Company not found' });
        }
        res.json(company);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Helper for sending notifications (soft fail)
const notifyCompany = async (company, subject, message, html) => {
    try {
        if (company.email) {
            await sendEmail(company.email, subject, message, html);
        }
    } catch (err) {
        console.error('Failed to notify company via email:', err);
    }
};

// @desc    Approve company
// @route   PATCH /api/admin/companies/:id/approve
// @access  Private (Admin)
const approveCompany = async (req, res) => {
    try {
        const company = await Company.findById(req.params.id);
        if (!company) {
            return res.status(404).json({ message: 'Company not found' });
        }

        const tempPassword = generateTempPassword();

        company.registrationStatus = 'approved';
        company.isActive = true;
        company.approvedAt = Date.now();
        company.approvedBy = req.admin ? req.admin._id : null;
        company.password = tempPassword;
        company.mustChangePassword = true;
        
        await company.save();

        await sendCredentialsEmail(company.email, tempPassword, company.name);

        res.json({ 
            message: 'Company approved and credentials generated', 
            company,
            credentials: {
                email: company.email,
                password: tempPassword
            }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Reject company
// @route   PATCH /api/admin/companies/:id/reject
// @access  Private (Admin)
const rejectCompany = async (req, res) => {
    try {
        const company = await Company.findById(req.params.id);
        if (!company) {
            return res.status(404).json({ message: 'Company not found' });
        }

        company.registrationStatus = 'rejected';
        company.isActive = false;
        
        await company.save();

        await notifyCompany(
            company,
            'Company Registration Rejected',
            'Your company registration has been rejected. Please contact support.',
            '<p>Your company registration has been <strong>rejected</strong>. Please contact support for more details.</p>'
        );

        res.json({ message: 'Company rejected', company });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Suspend company
// @route   PATCH /api/admin/companies/:id/suspend
// @access  Private (Admin)
const suspendCompany = async (req, res) => {
    try {
        const company = await Company.findById(req.params.id);
        if (!company) {
            return res.status(404).json({ message: 'Company not found' });
        }

        company.registrationStatus = 'suspended';
        company.isActive = false;
        
        await company.save();

        await notifyCompany(
            company,
            'Company Account Suspended',
            'Your company account has been suspended due to policy violations.',
            '<p>Your company account has been <strong>suspended</strong>. Please contact support immediately.</p>'
        );

        res.json({ message: 'Company suspended', company });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Delete company
// @route   DELETE /api/admin/companies/:id
// @access  Private (Admin)
const deleteCompany = async (req, res) => {
    try {
        const company = await Company.findById(req.params.id);
        if (!company) {
            return res.status(404).json({ message: 'Company not found' });
        }

        await company.deleteOne();
        res.json({ message: 'Company permanently deleted' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

module.exports = {
    getAllCompanies,
    getCompanyById,
    approveCompany,
    rejectCompany,
    suspendCompany,
    deleteCompany
};

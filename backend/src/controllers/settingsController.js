const User = require('../models/User');
const bcrypt = require('bcryptjs');

// @desc    Update Account & Security Settings
// @route   PUT /api/settings/account
// @access  Private
exports.updateAccountSecurity = async (req, res) => {
    try {
        const { email, phone, currentPassword, newPassword, isTwoFactorEnabled } = req.body;
        const user = await User.findById(req.user.id);

        if (!user) return res.status(404).json({ success: false, message: 'User not found' });

        if (email) user.email = email;
        if (phone) user.phone = phone;
        if (isTwoFactorEnabled !== undefined) user.isTwoFactorEnabled = isTwoFactorEnabled;

        if (currentPassword && newPassword) {
            const isMatch = await user.matchPassword(currentPassword);
            if (!isMatch) {
                return res.status(400).json({ success: false, message: 'Incorrect current password' });
            }
            user.password = newPassword; // Will be hashed by pre-save hook
        }

        await user.save();
        res.status(200).json({ success: true, data: user });
    } catch (error) {
        console.error('Error updating account settings:', error);
        res.status(500).json({ success: false, message: 'Server Error' });
    }
};

// @desc    Update Profile Settings (basic info, skills, etc.)
// @route   PUT /api/settings/profile
// @access  Private
exports.updateProfileSettings = async (req, res) => {
    try {
        const { name, bio, location, github, linkedin, portfolio, skills } = req.body;
        const user = await User.findByIdAndUpdate(
            req.user.id,
            { name, bio, location, github, linkedin, portfolio, skills },
            { new: true, runValidators: true }
        ).select('-password');
        
        if (!user) return res.status(404).json({ success: false, message: 'User not found' });
        res.status(200).json({ success: true, data: user });
    } catch (error) {
        console.error('Error updating profile settings:', error);
        res.status(500).json({ success: false, message: 'Server Error' });
    }
};

// @desc    Update Job Preferences
// @route   PUT /api/settings/job-preferences
// @access  Private
exports.updateJobPreferences = async (req, res) => {
    try {
        const preferences = req.body;
        const user = await User.findById(req.user.id);
        
        if (!user) return res.status(404).json({ success: false, message: 'User not found' });
        
        user.careerPreferences = { ...user.careerPreferences, ...preferences };
        await user.save();

        res.status(200).json({ success: true, data: user.careerPreferences });
    } catch (error) {
        console.error('Error updating job preferences:', error);
        res.status(500).json({ success: false, message: 'Server Error' });
    }
};

// @desc    Update Privacy Controls
// @route   PUT /api/settings/privacy
// @access  Private
exports.updatePrivacyControls = async (req, res) => {
    try {
        const privacySettings = req.body;
        const user = await User.findById(req.user.id);
        
        if (!user) return res.status(404).json({ success: false, message: 'User not found' });
        
        user.privacySettings = { ...user.privacySettings, ...privacySettings };
        await user.save();

        res.status(200).json({ success: true, data: user.privacySettings });
    } catch (error) {
        console.error('Error updating privacy settings:', error);
        res.status(500).json({ success: false, message: 'Server Error' });
    }
};

// @desc    Update Notification Preferences
// @route   PUT /api/settings/notifications
// @access  Private
exports.updateNotificationPreferences = async (req, res) => {
    try {
        const notificationPreferences = req.body;
        const user = await User.findById(req.user.id);
        
        if (!user) return res.status(404).json({ success: false, message: 'User not found' });
        
        user.notificationPreferences = { ...user.notificationPreferences, ...notificationPreferences };
        await user.save();

        res.status(200).json({ success: true, data: user.notificationPreferences });
    } catch (error) {
        console.error('Error updating notification preferences:', error);
        res.status(500).json({ success: false, message: 'Server Error' });
    }
};

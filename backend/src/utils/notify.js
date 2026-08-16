const Notification = require('../models/Notification');

const notify = async ({ recipient, message, type = 'Info', actionUrl }) => {
    try {
        if (!recipient || !message) return null;
        return await Notification.create({ recipient, message, type, actionUrl });
    } catch (error) {
        console.error('Failed to create notification:', error.message);
        return null;
    }
};

module.exports = notify;
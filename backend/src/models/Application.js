const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema({
    job: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Job',
        required: true,
    },
    candidate: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    resume: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Resume',
        required: true,
    },
    status: {
        type: String,
        enum: ['Applied', 'Reviewed', 'Shortlisted', 'Interviewing', 'Offered', 'Rejected'],
        default: 'Applied',
    },
    notes: {
        type: String,
    }
}, {
    timestamps: true,
});

const Application = mongoose.model('Application', applicationSchema);
module.exports = Application;
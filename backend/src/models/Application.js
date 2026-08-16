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
<<<<<<< HEAD
        enum: ['Applied', 'Reviewed', 'Shortlisted', 'Interviewing', 'Offered', 'Rejected'],
=======
        enum: ['Applied', 'Reviewed', 'Interviewing', 'Offered', 'Rejected'],
>>>>>>> origin/vedi
        default: 'Applied',
    },
    notes: {
        type: String,
    }
}, {
    timestamps: true,
});

const Application = mongoose.model('Application', applicationSchema);
<<<<<<< HEAD
module.exports = Application;
=======
module.exports = Application;
>>>>>>> origin/vedi

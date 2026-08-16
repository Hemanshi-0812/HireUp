const mongoose = require('mongoose');

const interviewSchema = new mongoose.Schema({
    application: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Application',
        required: true,
    },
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
    recruiter: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    scheduledAt: {
        type: Date,
        required: true,
    },
    durationMinutes: {
        type: Number,
        default: 30,
    },
    mode: {
        type: String,
        enum: ['Video', 'Phone', 'In-Person'],
        default: 'Video',
    },
    location: {
        type: String, // meeting link, phone number, or address
    },
    interviewers: [{
        type: String,
    }],
    round: {
        type: String,
        default: 'Screening',
    },
    status: {
        type: String,
        enum: ['Scheduled', 'Completed', 'Cancelled', 'Rescheduled', 'No-Show'],
        default: 'Scheduled',
    },
    feedback: {
        type: String,
    },
    rating: {
        type: Number,
        min: 1,
        max: 5,
    },
    notes: {
        type: String,
    },
}, {
    timestamps: true,
});

const Interview = mongoose.model('Interview', interviewSchema);
module.exports = Interview;
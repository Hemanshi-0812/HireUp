const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    requirements: [String],
    company: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Company',
        required: true,
    },
    recruiter: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        // relaxed: admin-created jobs may not have a recruiter assigned yet
    },
    status: {
        type: String,
        enum: ['Open', 'Closed', 'Draft'],
        default: 'Open',
    },
    location: {
        type: String,
    },
    salaryRange: {
        min: Number,
        max: Number,
        currency: { type: String, default: 'USD' }
    },
    type: {
        type: String,
        enum: ['Full-time', 'Part-time', 'Contract', 'Internship'],
        default: 'Full-time'
    },
    applicants: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Application'
    }]
}, {
    timestamps: true,
});

const Job = mongoose.model('Job', jobSchema);
module.exports = Job;
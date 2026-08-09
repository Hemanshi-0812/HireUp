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
    responsibilities: {
        type: String,
    },
    requirements: {
        type: [String],
    },
    skillsRequired: {
        type: [String],
    },
    department: {
        type: String,
    },
    jobType: {
        type: String,
        enum: ['Full-time', 'Part-time', 'Internship', 'Contract', 'Remote'],
    },
    experienceLevel: {
        type: String,
        enum: ['Entry', 'Mid', 'Senior', 'Lead'],
    },
    location: {
        city: String,
        state: String,
        country: String,
        isRemote: Boolean
    },
    salaryRange: {
        min: Number,
        max: Number,
        currency: { type: String, default: 'USD' }
    },
    numberOfOpenings: {
        type: Number,
        default: 1
    },
    applicationDeadline: {
        type: Date
    },
    status: {
        type: String,
        enum: ['draft', 'open', 'closed', 'paused'],
        default: 'draft',
    },
    postedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Company',
        required: true,
    },
    applicationsCount: {
        type: Number,
        default: 0
    },
    viewsCount: {
        type: Number,
        default: 0
    }
}, {
    timestamps: true,
});

// Indexes for efficient search/filtering
jobSchema.index({ skillsRequired: 1 });
jobSchema.index({ 'location.city': 1 });
jobSchema.index({ jobType: 1 });
jobSchema.index({ status: 1 });
jobSchema.index({ title: 'text', description: 'text' });

const Job = mongoose.model('Job', jobSchema);
module.exports = Job;

const mongoose = require('mongoose');

const jobMatchAnalysisSchema = new mongoose.Schema({
    resumeId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Resume',
        required: true,
        index: true
    },
    jobId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Job',
        required: true,
        index: true
    },
    matchPercent: {
        type: Number,
        required: true,
        default: 0
    },
    matchedSkills: {
        type: [String],
        default: []
    },
    missingSkills: {
        type: [String],
        default: []
    },
    recommendations: {
        type: [String],
        default: []
    },
    generatedAt: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true
});

// Ensure a resume and job combination is unique
jobMatchAnalysisSchema.index({ resumeId: 1, jobId: 1 }, { unique: true });

const JobMatchAnalysis = mongoose.model('JobMatchAnalysis', jobMatchAnalysisSchema);
module.exports = JobMatchAnalysis;

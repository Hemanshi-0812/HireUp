const mongoose = require('mongoose');

const aiReportSchema = new mongoose.Schema({
    applicationId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Application',
        required: true,
    },
    candidateId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    jobId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Job',
        required: true,
    },
    resumeId: {
<<<<<<< HEAD
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Resume',
    },  
=======
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Resume',
        required: true,
    },
>>>>>>> origin/vedi
    atsScore: {
        type: Number,
        default: 0,
    },
    candidateMatchingScore: {
        type: Number,
        default: 0,
    },
    industryReadinessScore: {
        type: Number,
        default: 0,
    },
    skillGapAnalysis: {
        missing_skills: [String],
        matching_skills: [String],
    },
    parsedData: {
        skills: [String],
        experience: [String],
        education: [String],
        projects: [String],
        certifications: [String],
    },
    confidenceScore: {
        type: Number,
        default: 0,
    }
}, {
    timestamps: true,
    collection: 'aireports' // Ensure it matches the python service collection name
});

const AIReport = mongoose.model('AIReport', aiReportSchema);
module.exports = AIReport;

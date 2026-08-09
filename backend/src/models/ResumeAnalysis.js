const mongoose = require('mongoose');

const resumeAnalysisSchema = new mongoose.Schema({
    resumeId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Resume',
        required: true,
        index: true
    },
    atsScore: {
        type: Number,
        required: true,
        default: 0
    },
    sectionScores: {
        summary: { type: Number, default: 0 },
        skills: { type: Number, default: 0 },
        experience: { type: Number, default: 0 },
        projects: { type: Number, default: 0 },
        education: { type: Number, default: 0 },
        formatting: { type: Number, default: 0 }
    },
    heatmapIndicators: [{
        section: { type: String, required: true }, // e.g., 'experience', 'skills'
        status: { type: String, enum: ['strong', 'needs_improvement', 'weak'], required: true },
        problem: { type: String, required: true },
        suggestion: { type: String, required: true }
    }],
    generatedAt: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true
});

const ResumeAnalysis = mongoose.model('ResumeAnalysis', resumeAnalysisSchema);
module.exports = ResumeAnalysis;

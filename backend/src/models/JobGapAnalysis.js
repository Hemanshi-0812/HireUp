const mongoose = require('mongoose');

const jdSkillSchema = new mongoose.Schema({
    name: { type: String, required: true },
    requirement_type: { type: String, enum: ['required', 'preferred'], required: true },
    emphasis: { type: String, enum: ['high', 'medium', 'low'], default: 'medium' }
}, { _id: false });

const matchedSkillSchema = new mongoose.Schema({
    name: { type: String, required: true },
    resume_skill_ref: { type: String }, // name of skill in resume
    jd_skill_ref: { type: String }      // name of skill in JD
}, { _id: false });

const missingSkillSchema = new mongoose.Schema({
    name: { type: String, required: true },
    priority: { type: String, enum: ['High', 'Medium', 'Low'], required: true },
    reason: { type: String }
}, { _id: false });

const jobGapAnalysisSchema = new mongoose.Schema({
    resumeSkillAnalysisId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'ResumeSkillAnalysis',
        required: true,
        index: true
    },
    jobDescriptionText: {
        type: String,
        required: true
    },
    jdSkills: [jdSkillSchema],
    matchedSkills: [matchedSkillSchema],
    missingSkills: [missingSkillSchema],
    jobMatchPercent: {
        type: Number,
        required: true,
        default: 0
    },
    recommendedChanges: [{ type: String }],
    generatedAt: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true
});

const JobGapAnalysis = mongoose.model('JobGapAnalysis', jobGapAnalysisSchema);
module.exports = JobGapAnalysis;

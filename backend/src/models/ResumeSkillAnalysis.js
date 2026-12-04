const mongoose = require('mongoose');

const extractedSkillSchema = new mongoose.Schema({
    name: { type: String, required: true },
    category: { 
        type: String, 
        enum: ['Programming', 'Frontend', 'Backend', 'Database', 'Cloud', 'AI/ML', 'DevOps', 'Soft Skills', 'Other'],
        required: true 
    },
    confidence: { type: Number, required: true, min: 0, max: 100 },
    experience_level: { 
        type: String, 
        enum: ['Beginner', 'Intermediate', 'Advanced', 'Expert'],
        required: true 
    },
    proficiency_score: { type: Number, required: true, min: 0, max: 100 },
    years_estimate: { type: Number, default: null },
    market_demand: { type: Number, default: null }, // Null if unavailable
    evidence: [{ type: String }],
    source_sections: [{ type: String }]
}, { _id: false });

const resumeSkillAnalysisSchema = new mongoose.Schema({
    resumeId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Resume',
        required: true,
        index: true
    },
    resumeFileHash: {
        type: String,
        required: true,
    },
    skills: [extractedSkillSchema],
    generatedAt: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true
});

const ResumeSkillAnalysis = mongoose.model('ResumeSkillAnalysis', resumeSkillAnalysisSchema);
module.exports = ResumeSkillAnalysis;

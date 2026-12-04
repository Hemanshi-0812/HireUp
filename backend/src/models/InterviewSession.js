const mongoose = require('mongoose');

const interviewSessionSchema = new mongoose.Schema({
    candidate_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    resume_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Resume'
    },
    job_description_text: {
        type: String
    },
    interview_type: {
        type: String,
        enum: ['Technical', 'HR', 'Behavioral', 'Scenario', 'Mixed'],
        required: true
    },
    seniority: {
        type: String,
        enum: ['Fresher', '1-3 yrs', 'Senior'],
        required: true
    },
    company_type: {
        type: String,
        enum: ['Product-based', 'Service-based', 'Startup']
    },
    mode: {
        type: String,
        enum: ['mock', 'practice', 'drill'],
        required: true
    },
    status: {
        type: String,
        enum: ['in_progress', 'completed', 'abandoned'],
        default: 'in_progress'
    },
    overall_score: {
        type: Number
    },
    category_scores: {
        type: Map,
        of: Number
    },
    started_at: {
        type: Date,
        default: Date.now
    },
    completed_at: {
        type: Date
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('InterviewSession', interviewSessionSchema);

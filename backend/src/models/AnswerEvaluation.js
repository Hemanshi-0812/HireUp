const mongoose = require('mongoose');

const answerEvaluationSchema = new mongoose.Schema({
    answer_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Answer',
        required: true
    },
    scores: {
        relevance: Number,
        clarity: Number,
        structure: Number,
        depth: Number,
        correctness: Number
    },
    overall_score: {
        type: Number
    },
    strengths: [{
        type: String
    }],
    weak_phrases: [{
        original_snippet: String,
        issue: String,
        suggested_rewrite: String
    }],
    missing_points: [{
        type: String
    }],
    red_flags: [{
        type: String
    }],
    evaluated_at: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('AnswerEvaluation', answerEvaluationSchema);

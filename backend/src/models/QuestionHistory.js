const mongoose = require('mongoose');

const questionHistorySchema = new mongoose.Schema({
    candidate_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    question_text_hash: {
        type: String,
        required: true
    },
    category: {
        type: String,
        required: true
    },
    used_in_session_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'InterviewSession'
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('QuestionHistory', questionHistorySchema);

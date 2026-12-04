const mongoose = require('mongoose');

const answerSchema = new mongoose.Schema({
    question_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'InterviewQuestion',
        required: true
    },
    answer_text: {
        type: String
    },
    star_fields: {
        situation: String,
        task: String,
        action: String,
        result: String
    },
    answer_status: {
        type: String,
        enum: ['answered', 'skipped', 'dont_know', 'auto_submitted_timeout'],
        default: 'answered'
    },
    time_taken_seconds: {
        type: Number
    },
    submitted_at: {
        type: Date
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Answer', answerSchema);

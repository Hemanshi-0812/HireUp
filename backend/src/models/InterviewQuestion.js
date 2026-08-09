const mongoose = require('mongoose');

const interviewQuestionSchema = new mongoose.Schema({
    session_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'InterviewSession',
        required: true
    },
    category: {
        type: String,
        enum: ['Technical', 'HR', 'Behavioral', 'Scenario'],
        required: true
    },
    text: {
        type: String,
        required: true
    },
    difficulty: {
        type: String,
        enum: ['Easy', 'Medium', 'Hard'],
        required: true
    },
    grounded_in: {
        type: String
    },
    ideal_answer_points: [{
        type: String
    }],
    order_index: {
        type: Number,
        required: true
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('InterviewQuestion', interviewQuestionSchema);

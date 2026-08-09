const mongoose = require('mongoose');

const prepTaskSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    taskType: {
        type: String,
        required: true, // e.g., 'resume_review', 'mock_interview_1', 'skill_assessment'
    },
    completed: {
        type: Boolean,
        default: false,
    },
    completedAt: {
        type: Date,
    },
    score: {
        type: Number,
        default: null, // optional score if the task is an assessment
    }
}, {
    timestamps: true,
});

const PrepTask = mongoose.model('PrepTask', prepTaskSchema);
module.exports = PrepTask;

const mongoose = require('mongoose');

const candidateInterviewSettingsSchema = new mongoose.Schema({
    candidate_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        unique: true
    },
    feedback_tone: {
        type: String,
        enum: ['Encouraging', 'Direct'],
        default: 'Encouraging'
    },
    leaderboard_opt_in: {
        type: Boolean,
        default: false
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('CandidateInterviewSettings', candidateInterviewSettingsSchema);

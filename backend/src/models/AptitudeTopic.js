const mongoose = require('mongoose');

const AptitudeTopicSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    difficulty: {
        type: String,
        enum: ['Easy', 'Easy-Medium', 'Medium', 'Medium-Hard', 'Hard', 'Difficult-Hard'],
        required: true
    },
    learnUrl: {
        type: String,
        required: true
    },
    practiceUrl: {
        type: String
    },
    sourceUrl: {
        type: String
    },
    orderIndex: {
        type: Number,
        required: true
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('AptitudeTopic', AptitudeTopicSchema);

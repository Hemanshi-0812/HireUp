const mongoose = require('mongoose');

const contentLibraryQuestionSchema = new mongoose.Schema({
    category: {
        type: String,
        required: true
    },
    text: {
        type: String,
        required: true
    },
    sample_answer: {
        type: String,
        required: true
    },
    role_tags: [{
        type: String
    }],
    company_tags: [{
        type: String
    }]
}, {
    timestamps: true
});

module.exports = mongoose.model('ContentLibraryQuestion', contentLibraryQuestionSchema);

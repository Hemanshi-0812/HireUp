const mongoose = require('mongoose');

const LinkHealthCheckSchema = new mongoose.Schema({
    refType: {
        type: String,
        enum: ['AptitudeTopic', 'CodingTopic'],
        required: true
    },
    refId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        refPath: 'refType'
    },
    url: {
        type: String,
        required: true
    },
    lastCheckedAt: {
        type: Date,
        required: true
    },
    statusCode: {
        type: Number
    },
    isHealthy: {
        type: Boolean,
        required: true
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('LinkHealthCheck', LinkHealthCheckSchema);

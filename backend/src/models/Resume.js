const mongoose = require('mongoose');

const versionSchema = new mongoose.Schema({
    fileUrl: { type: String, required: true },
    fileName: { type: String, required: true },
    cloudinaryId: { type: String, required: true },
    fileSize: { type: Number }, // in bytes
    versionNumber: { type: Number, required: true },
    parsedData: { type: Object, default: {} }
}, { _id: true, timestamps: true });

const resumeSchema = new mongoose.Schema({
    candidate: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    title: {
        type: String,
        required: true, // e.g., "Frontend Resume", "Backend Resume"
    },
    isDefault: {
        type: Boolean,
        default: false,
    },
    atsScore: { type: Number, default: 0 },
    atsFeedback: [String],
    privacy: {
        type: String,
        enum: ['Private', 'Public', 'Recruiters Only'],
        default: 'Private',
    },
    versions: [versionSchema],
    // Analytics
    views: {
        type: Number,
        default: 0,
    },
    downloads: {
        type: Number,
        default: 0,
    },
    applications: {
        type: Number,
        default: 0,
    }
}, {
    timestamps: true,
});

const Resume = mongoose.model('Resume', resumeSchema);
module.exports = Resume;

const mongoose = require('mongoose');

const CalendarEntrySchema = new mongoose.Schema({
    planId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'PlacementCalendarPlan',
        required: true
    },
    phase: {
        type: String,
        enum: ['aptitude', 'coding'],
        required: true
    },
    scheduledDate: {
        type: Date,
        required: true
    },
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
    status: {
        type: String,
        enum: ['pending', 'in_progress', 'done'],
        default: 'pending'
    },
    completedAt: {
        type: Date
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('CalendarEntry', CalendarEntrySchema);

const mongoose = require('mongoose');

const PlacementCalendarPlanSchema = new mongoose.Schema({
    candidate: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    startDate: {
        type: Date,
        required: true
    },
    totalDays: {
        type: Number,
        required: true
    },
    aptitudeDays: {
        type: Number,
        required: true
    },
    codingDays: {
        type: Number,
        required: true
    },
    dailyCapacity: {
        type: String,
        enum: ['part_time', 'full_time'],
        default: 'part_time'
    },
    planVariant: {
        type: String,
        enum: ['standard', 'fast_track', 'crash'],
        default: 'standard'
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('PlacementCalendarPlan', PlacementCalendarPlanSchema);

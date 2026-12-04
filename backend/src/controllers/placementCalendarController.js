const PlacementCalendarPlan = require('../models/PlacementCalendarPlan');
const CalendarEntry = require('../models/CalendarEntry');
const { generateCalendarEntries } = require('../services/calendarGeneratorService');

exports.generatePlan = async (req, res) => {
    try {
        const { startDate, totalDays, aptitudeDays, codingDays, dailyCapacity, planVariant } = req.body;

        // Create the plan
        const plan = await PlacementCalendarPlan.create({
            candidate: req.user.id,
            startDate: new Date(startDate),
            totalDays,
            aptitudeDays,
            codingDays,
            dailyCapacity,
            planVariant
        });

        // Generate the entries
        const entries = await generateCalendarEntries(plan);

        res.status(201).json({ success: true, data: { plan, entries } });
    } catch (error) {
        console.error('Error generating calendar:', error);
        res.status(500).json({ success: false, message: 'Server error generating calendar' });
    }
};

exports.getPlan = async (req, res) => {
    try {
        const { planId } = req.params;
        let plan;
        
        if (planId === 'current') {
            // Find latest plan for user
            plan = await PlacementCalendarPlan.findOne({ candidate: req.user.id }).sort('-createdAt');
            if (!plan) {
                return res.status(200).json({ success: true, data: null });
            }
        } else {
            plan = await PlacementCalendarPlan.findOne({ _id: planId, candidate: req.user.id });
            if (!plan) return res.status(404).json({ success: false, message: 'Plan not found' });
        }

        const entries = await CalendarEntry.find({ planId: plan._id })
            .populate('refId')
            .sort('scheduledDate');

        res.status(200).json({ success: true, data: { plan, entries } });
    } catch (error) {
        console.error('Error fetching calendar:', error);
        res.status(500).json({ success: false, message: 'Server error fetching calendar' });
    }
};

exports.updateEntry = async (req, res) => {
    try {
        const { entryId } = req.params;
        const { status } = req.body;

        const entry = await CalendarEntry.findOneAndUpdate(
            { _id: entryId },
            { 
                status,
                completedAt: status === 'done' ? new Date() : null
            },
            { new: true }
        ).populate('refId');

        if (!entry) return res.status(404).json({ success: false, message: 'Entry not found' });

        res.status(200).json({ success: true, data: entry });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server error updating entry' });
    }
};

exports.regeneratePlan = async (req, res) => {
    try {
        const { planId } = req.params;
        const { totalDays, startDate } = req.body; // new settings if any

        const plan = await PlacementCalendarPlan.findOne({ _id: planId, candidate: req.user.id });
        if (!plan) return res.status(404).json({ success: false, message: 'Plan not found' });

        // Update plan if needed
        if (totalDays) plan.totalDays = totalDays;
        if (startDate) plan.startDate = new Date(startDate);
        
        await plan.save();

        // For MVP, if they regenerate, we just wipe pending and rebuild.
        // Actually, wiping pending and rebuilding using generateCalendarEntries will insert duplicate topics 
        // if they were already done? Yes, we need to pass existing completed items to the generator.
        
        const completedEntries = await CalendarEntry.find({ planId: plan._id, status: { $ne: 'pending' } });
        const completedTopicIds = completedEntries.map(e => e.refId.toString());

        await CalendarEntry.deleteMany({ planId: plan._id, status: 'pending' });

        // A quick hack for generator to exclude completed:
        // We can pass completedTopicIds to a modified generateCalendarEntries
        // But let's just run it, and then delete the new pending entries that match completed topics
        const newEntries = await generateCalendarEntries(plan);
        
        await CalendarEntry.deleteMany({ 
            planId: plan._id, 
            status: 'pending',
            refId: { $in: completedTopicIds }
        });

        const finalEntries = await CalendarEntry.find({ planId: plan._id }).populate('refId').sort('scheduledDate');

        res.status(200).json({ success: true, data: { plan, entries: finalEntries } });
    } catch (error) {
        console.error('Error regenerating:', error);
        res.status(500).json({ success: false, message: 'Server error regenerating calendar' });
    }
};

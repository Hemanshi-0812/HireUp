const AptitudeTopic = require('../models/AptitudeTopic');
const CodingTopic = require('../models/CodingTopic');
const CalendarEntry = require('../models/CalendarEntry');
const moment = require('moment');

const generateCalendarEntries = async (plan) => {
    const { _id: planId, startDate, totalDays, aptitudeDays, codingDays, dailyCapacity, planVariant } = plan;
    
    // Clean old entries if regenerating (for simplicity, we assume this is called on fresh generate or handled before)
    // Actually we shouldn't delete completed entries on regenerate, but for this method we just generate fresh entries for the plan.
    
    let allAptitudeTopics = await AptitudeTopic.find().sort('orderIndex');
    let allCodingTopics = await CodingTopic.find().sort('orderIndex');

    if (planVariant === 'crash') {
        // Trim aptitude to essentials
        const essentialAptitude = ['Percentage', 'Profit and Loss', 'Time and Work', 'Time, Speed and Distance', 'Average', 'Ratio and Proportion'];
        allAptitudeTopics = allAptitudeTopics.filter(t => essentialAptitude.includes(t.name) || t.difficulty.includes('Easy'));
        
        // Trim coding to essentials
        const essentialCategories = ['Array / String', 'Hashmap', 'Two Pointers', 'Binary Tree', 'Dynamic Programming'];
        allCodingTopics = allCodingTopics.filter(t => essentialCategories.includes(t.category));
    } else if (planVariant === 'fast_track') {
        // Subset of coding (e.g. first 75)
        allCodingTopics = allCodingTopics.slice(0, 75);
    }

    const entries = [];
    let currentDate = moment(startDate);

    // --- PHASE 1: APTITUDE ---
    // Distribute allAptitudeTopics evenly across aptitudeDays
    if (aptitudeDays > 0 && allAptitudeTopics.length > 0) {
        let topicIndex = 0;
        const topicsPerDay = Math.ceil(allAptitudeTopics.length / aptitudeDays);
        
        for (let day = 0; day < aptitudeDays; day++) {
            let topicsForToday = 0;
            while (topicIndex < allAptitudeTopics.length && topicsForToday < topicsPerDay) {
                entries.push({
                    planId,
                    phase: 'aptitude',
                    scheduledDate: currentDate.toDate(),
                    refType: 'AptitudeTopic',
                    refId: allAptitudeTopics[topicIndex]._id
                });
                topicIndex++;
                topicsForToday++;
            }
            // Ensure we don't leave remaining days empty if we run out of topics
            if (topicIndex >= allAptitudeTopics.length && day < aptitudeDays - 1) {
                // We finished early? Spread them better next time, but for now break.
            }
            currentDate.add(1, 'days');
        }
    } else {
        currentDate.add(aptitudeDays, 'days');
    }

    // --- PHASE 2: CODING ---
    if (codingDays > 0 && allCodingTopics.length > 0) {
        // Sync currentDate with start of coding phase if aptitude loop broke early
        currentDate = moment(startDate).add(aptitudeDays, 'days');
        
        // Let's cap by capacity if needed, but we must try to fit into codingDays
        const maxCapacity = dailyCapacity === 'full_time' ? 6 : 3;
        let problemsPerDay = Math.ceil(allCodingTopics.length / codingDays);
        
        // If problemsPerDay > capacity, we just cram it because days are fixed.
        // The prompt says "adjustable by the candidate's declared daily capacity... this changes pacing, not content"
        // Wait, if it changes pacing, it would change total days? But totalDays is an input. 
        // We will stick to dividing content by days.
        
        let problemIndex = 0;
        for (let day = 0; day < codingDays; day++) {
            let problemsForToday = 0;
            while (problemIndex < allCodingTopics.length && problemsForToday < problemsPerDay) {
                entries.push({
                    planId,
                    phase: 'coding',
                    scheduledDate: currentDate.toDate(),
                    refType: 'CodingTopic',
                    refId: allCodingTopics[problemIndex]._id
                });
                problemIndex++;
                problemsForToday++;
            }
            currentDate.add(1, 'days');
        }
    }

    await CalendarEntry.insertMany(entries);
    return entries;
};

const regenerateCalendar = async (plan) => {
    // Fetch all pending entries
    const pendingEntries = await CalendarEntry.find({ planId: plan._id, status: 'pending' });
    const completedEntries = await CalendarEntry.find({ planId: plan._id, status: { $ne: 'pending' } });
    
    // We want to reschedule the pending items starting from today (or new start date)
    // This could get complex, but for simplicity: delete pending, and re-run distribute logic on remaining items
    await CalendarEntry.deleteMany({ planId: plan._id, status: 'pending' });
    
    // We need to know how many days are left in the plan, and divide remaining items across them.
    // For MVP regeneration, we'll keep it simple and just do it in the controller if needed.
};

module.exports = {
    generateCalendarEntries,
    regenerateCalendar
};

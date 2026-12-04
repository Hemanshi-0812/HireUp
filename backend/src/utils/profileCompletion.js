const User = require('../models/User');
const Resume = require('../models/Resume');

function calculateProfileCompletionScore(user, resumeCount = 0) {
    let score = 0;
    const checks = [
        { weight: 10, filled: !!user.name?.trim() },
        { weight: 10, filled: !!user.phone?.trim() },
        { weight: 10, filled: !!user.bio?.trim() },
        { weight: 10, filled: !!user.location?.trim() },
        { weight: 10, filled: !!user.github?.trim() },
        { weight: 10, filled: !!user.linkedin?.trim() },
        { weight: 10, filled: !!user.portfolio?.trim() },
        { weight: 10, filled: Array.isArray(user.skills) && user.skills.length > 0 },
        { weight: 10, filled: !!user.careerPreferences?.desiredRoles?.length || !!user.careerPreferences?.preferredLocations?.length },
        { weight: 10, filled: resumeCount > 0 },
        // Bonus/Alternative points from parsed resume data
        { weight: 10, filled: Array.isArray(user.experience) && user.experience.length > 0 },
        { weight: 10, filled: Array.isArray(user.education) && user.education.length > 0 },
        { weight: 10, filled: Array.isArray(user.projects) && user.projects.length > 0 },
    ];

    for (const check of checks) {
        if (check.filled) score += check.weight;
    }

    return Math.min(100, score);
}

async function updateProfileCompletionScore(userId) {
    const user = await User.findById(userId);
    if (!user) return 0;

    const resumeCount = await Resume.countDocuments({ candidate: userId });
    const score = calculateProfileCompletionScore(user, resumeCount);

    if (user.profileCompletionScore !== score) {
        user.profileCompletionScore = score;
        await user.save();
    }

    return score;
}

module.exports = {
    calculateProfileCompletionScore,
    updateProfileCompletionScore,
};

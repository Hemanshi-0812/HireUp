const Job = require('../models/Job');
const Application = require('../models/Application');

// @desc    Get recruiter dashboard stats
// @route   GET /api/recruiter/dashboard/stats
// @access  Private (Recruiter)
const getDashboardStats = async (req, res) => {
    try {
        const companyId = req.company._id;

        const totalJobsPosted = await Job.countDocuments({ postedBy: companyId });
        const activeJobs = await Job.countDocuments({ postedBy: companyId, status: 'open' });
        const closedJobs = await Job.countDocuments({ postedBy: companyId, status: 'closed' });

        // Find all jobs by this company to get their IDs
        const jobs = await Job.find({ postedBy: companyId }).select('_id title');
        const jobIds = jobs.map(j => j._id);

        const totalApplicationsReceived = await Application.countDocuments({ job: { $in: jobIds } });

        // Calculate applications this week
        const oneWeekAgo = new Date();
        oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
        const applicationsThisWeek = await Application.countDocuments({
            job: { $in: jobIds },
            createdAt: { $gte: oneWeekAgo }
        });

        // Top performing job (most applications)
        let topPerformingJob = null;
        if (jobIds.length > 0) {
            const topJobAggr = await Application.aggregate([
                { $match: { job: { $in: jobIds } } },
                { $group: { _id: '$job', count: { $sum: 1 } } },
                { $sort: { count: -1 } },
                { $limit: 1 }
            ]);

            if (topJobAggr.length > 0) {
                const topJob = jobs.find(j => j._id.toString() === topJobAggr[0]._id.toString());
                if (topJob) {
                    topPerformingJob = {
                        title: topJob.title,
                        applicationsCount: topJobAggr[0].count
                    };
                }
            }
        }

        // Recent applicants
        const recentApplicants = await Application.find({ job: { $in: jobIds } })
            .populate('candidate', 'name avatar')
            .populate('job', 'title')
            .sort({ createdAt: -1 })
            .limit(5);

        // Profile completeness (simple logic)
        let fieldsFilled = 0;
        const totalFields = 8;
        if (req.company.name) fieldsFilled++;
        if (req.company.email) fieldsFilled++;
        if (req.company.industry) fieldsFilled++;
        if (req.company.companySize) fieldsFilled++;
        if (req.company.description) fieldsFilled++;
        if (req.company.location) fieldsFilled++;
        if (req.company.logo) fieldsFilled++;
        if (req.company.socialLinks && (req.company.socialLinks.linkedin || req.company.socialLinks.twitter || req.company.socialLinks.facebook)) fieldsFilled++;
        
        const profileCompleteness = Math.round((fieldsFilled / totalFields) * 100);

        res.json({
            totalJobsPosted,
            activeJobs,
            closedJobs,
            totalApplicationsReceived,
            applicationsThisWeek,
            topPerformingJob,
            recentApplicants: recentApplicants.map(app => ({
                id: app._id,
                candidateName: app.candidate?.name || 'Unknown',
                candidateAvatar: app.candidate?.avatar,
                jobTitle: app.job?.title || 'Unknown',
                appliedAt: app.createdAt,
                status: app.status
            })),
            profileCompleteness
        });
    } catch (error) {
        console.error('Error in getDashboardStats:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

module.exports = {
    getDashboardStats
};

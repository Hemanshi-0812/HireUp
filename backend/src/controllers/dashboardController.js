const User = require('../models/User');
const Application = require('../models/Application');
const Job = require('../models/Job');
const Resume = require('../models/Resume');
const ResumeAnalysis = require('../models/ResumeAnalysis');
const { calculateProfileCompletionScore } = require('../utils/profileCompletion');
const PrepTask = require('../models/PrepTask');
const InterviewSession = require('../models/InterviewSession');

// @desc    Get Candidate Dashboard Scores
// @route   GET /api/dashboard/scores
// @access  Private
exports.getDashboardScores = async (req, res) => {
    try {
        const userId = req.user.id;
        const user = await User.findById(userId);
        
        if (!user) return res.status(404).json({ success: false, message: 'User not found' });

        // 1. Profile Completion Score
        let profileScore = 0;
        let profileBreakdown = {
            photoUploaded: !!(user.avatar && !user.avatar.includes('anonymous')), // 5%
            headlineFilled: !!user.bio, // Wait, headline/bio are mixed. Bio is 10%, Headline 5%. Let's approximate bio as 15% for both.
            bioFilled: !!user.bio, // 15% combined
            resumeUploaded: false, // 15%
            skillsAdded: user.skills && user.skills.length >= 3, // 15%
            workExperience: user.experience && user.experience.length >= 1, // 20%
            education: user.education && user.education.length >= 1, // 15%
            jobPreferences: user.careerPreferences && (user.careerPreferences.desiredRoles?.length > 0 || user.careerPreferences.jobTypes?.length > 0), // 10%
            portfolioAdded: !!(user.portfolio || user.github || user.linkedin) // 5%
        };

        if (profileBreakdown.photoUploaded) profileScore += 5;
        if (profileBreakdown.bioFilled) profileScore += 15;
        
        const resumes = await Resume.find({ candidate: userId });
        if (resumes.length > 0) {
            profileBreakdown.resumeUploaded = true;
            profileScore += 15;
        }

        if (profileBreakdown.skillsAdded) profileScore += 15;
        if (profileBreakdown.workExperience) profileScore += 20;
        if (profileBreakdown.education) profileScore += 15;
        if (profileBreakdown.jobPreferences) profileScore += 10;
        if (profileBreakdown.portfolioAdded) profileScore += 5;

        // 2. ATS Score (Highest among all resumes)
        let atsScore = 0;
        if (resumes.length > 0) {
            atsScore = Math.max(...resumes.map(r => r.atsScore || 0));
        }

        // 3. Prep Tasks Score
        const totalPrepTasks = 5; // e.g. 5 total available tasks
        const completedTasks = await PrepTask.countDocuments({ user: userId, completed: true });
        const prepScore = Math.round((completedTasks / totalPrepTasks) * 100) || 0;

        // 4. Interview Scores
        const interviews = await InterviewSession.find({ candidate: userId, status: 'Completed' }).sort('-createdAt');
        let interviewAvgScore = 0;
        let recentInterviewScore = 0;
        if (interviews.length > 0) {
            recentInterviewScore = interviews[0].overallScore || 0;
            const totalScore = interviews.reduce((sum, int) => sum + (int.overallScore || 0), 0);
            interviewAvgScore = Math.round(totalScore / interviews.length);
        }

        // 5. AI Readiness Score
        // Base weights: Resume 30%, Profile 20%, Prep 25%, Interview 25%
        let aiReadinessScore = 0;
        if (interviews.length === 0) {
            // Redistribute interview 25% proportionally to others
            // Total remaining weight = 75%. New weights: Resume = 30/75 (40%), Profile = 20/75 (26.6%), Prep = 25/75 (33.3%)
            aiReadinessScore = (atsScore * 0.40) + (profileScore * 0.266) + (prepScore * 0.333);
        } else {
            aiReadinessScore = (atsScore * 0.30) + (profileScore * 0.20) + (prepScore * 0.25) + (interviewAvgScore * 0.25);
        }
        aiReadinessScore = Math.round(aiReadinessScore);

        // Update user if changed
        if (user.profileCompletionScore !== profileScore || user.atsScoreAverage !== atsScore || user.interviewReadinessScore !== aiReadinessScore) {
            user.profileCompletionScore = profileScore;
            user.atsScoreAverage = atsScore;
            user.interviewReadinessScore = aiReadinessScore;
            await user.save();
        }

        res.status(200).json({
            success: true,
            data: {
                atsScore,
                profileScore,
                profileBreakdown,
                prepScore,
                interviewAvgScore,
                recentInterviewScore,
                aiReadinessScore,
                hasInterviews: interviews.length > 0
            }
        });
    } catch (error) {
        console.error('Error fetching dashboard scores:', error);
        res.status(500).json({ success: false, message: 'Server Error' });
    }
};

// @desc    Get Candidate Dashboard Data
// @route   GET /api/dashboard/candidate
// @access  Private
exports.getCandidateDashboardData = async (req, res) => {
    try {
        const userId = req.user.id;

        // Fetch User with populated saved and applied jobs
        const user = await User.findById(userId)
            .populate('savedJobs', 'title company location type salary')
            .populate({
                path: 'appliedJobs',
                populate: {
                    path: 'job',
                    select: 'title company location'
                }
            })
            .select('-password');

        if (!user) {
            return res.status(404).json({ success: false, message: 'User not found' });
        }

        // Aggregate Application Status for Charts
        // Let's assume Application model has a 'status' field: ['Pending', 'Reviewed', 'Interviewing', 'Rejected', 'Offered']
        const appStatusAggregation = await Application.aggregate([
            { $match: { applicant: user._id } },
            { $group: { _id: "$status", count: { $sum: 1 } } }
        ]);

        const chartData = {
            applicationStatus: appStatusAggregation.map(item => ({
                name: item._id,
                value: item.count
            })),
            // Mocking Weekly Activity for now
            weeklyActivity: [
                { name: 'Mon', applications: 1, profileViews: 4 },
                { name: 'Tue', applications: 2, profileViews: 7 },
                { name: 'Wed', applications: 0, profileViews: 2 },
                { name: 'Thu', applications: 4, profileViews: 9 },
                { name: 'Fri', applications: 1, profileViews: 3 },
                { name: 'Sat', applications: 0, profileViews: 1 },
                { name: 'Sun', applications: 0, profileViews: 0 },
            ],
            // Mocking Hiring Trend for now
            hiringTrend: [
                { month: 'Jan', tech: 120, design: 80, product: 60 },
                { month: 'Feb', tech: 150, design: 90, product: 70 },
                { month: 'Mar', tech: 180, design: 110, product: 85 },
                { month: 'Apr', tech: 220, design: 100, product: 90 },
            ]
        };

        // Get Job Matches based on skills (basic matching for Phase 1)
        const jobMatches = await Job.find({
            skillsRequired: { $in: user.skills || [] },
            status: 'Open'
        }).limit(5).select('title company location type salary skillsRequired');

        const resumeCount = await Resume.countDocuments({ candidate: userId });
        const liveProfileScore = calculateProfileCompletionScore(user, resumeCount);
        if (user.profileCompletionScore !== liveProfileScore) {
            user.profileCompletionScore = liveProfileScore;
            await user.save();
        }

        // Dynamically calculate highest ATS score from all analyzed resumes
        const userResumes = await Resume.find({ candidate: userId }).select('_id');
        const resumeIds = userResumes.map(r => r._id);
        const analyses = await ResumeAnalysis.find({ resumeId: { $in: resumeIds } });
        
        let highestAtsScore = 0;
        if (analyses && analyses.length > 0) {
            highestAtsScore = Math.max(...analyses.map(a => a.atsScore || 0));
        }

        if (user.atsScoreAverage !== highestAtsScore) {
            user.atsScoreAverage = highestAtsScore;
            await user.save();
        }

        const dashboardData = {
            profile: {
                name: user.name,
                avatar: user.avatar,
                profileCompletionScore: liveProfileScore,
                atsScoreAverage: highestAtsScore,
                industryReadinessScore: user.industryReadinessScore || 0,
            },
            stats: {
                totalApplications: user.appliedJobs.length,
                savedJobsCount: user.savedJobs.length,
                interviewsScheduled: user.calendar ? user.calendar.filter(c => c.type === 'Interview').length : 0,
            },
            recentApplications: user.appliedJobs.slice(0, 5),
            savedJobs: user.savedJobs.slice(0, 5),
            upcomingInterviews: user.calendar ? user.calendar.filter(c => c.type === 'Interview' && new Date(c.date) > new Date()).slice(0, 3) : [],
            jobMatches: jobMatches,
            charts: chartData
        };

        res.status(200).json({
            success: true,
            data: dashboardData
        });

    } catch (error) {
        console.error('Error fetching dashboard data:', error);
        res.status(500).json({ success: false, message: 'Server Error' });
    }
};

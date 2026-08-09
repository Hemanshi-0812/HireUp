const User = require('../models/User');
const Application = require('../models/Application');
const Resume = require('../models/Resume');
const { calculateProfileCompletionScore, updateProfileCompletionScore } = require('../utils/profileCompletion');

// @desc    Update candidate profile
// @route   PUT /api/candidates/profile
// @access  Private (Candidate)
const updateProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        const { 
            name, avatar, bio, phone, github, linkedin, portfolio, location,
            education, experience, projects, skills, certifications, languages, achievements,
            detailedSkills, industryReadinessScore, atsScoreAverage, interviewReadinessScore, careerPreferences,
            xp, level, badges, calendar, leaderboardRank
        } = req.body;

        if (name) user.name = name;
        if (avatar) user.avatar = avatar;
        if (bio !== undefined) user.bio = bio;
        if (phone !== undefined) user.phone = phone;
        if (github !== undefined) user.github = github;
        if (linkedin !== undefined) user.linkedin = linkedin;
        if (portfolio !== undefined) user.portfolio = portfolio;
        if (location !== undefined) user.location = location;
        if (education) user.education = education;
        if (experience) user.experience = experience;
        if (projects) user.projects = projects;
        if (skills) user.skills = skills;
        if (detailedSkills) user.detailedSkills = detailedSkills;
        if (certifications) user.certifications = certifications;
        if (languages) user.languages = languages;
        if (achievements) user.achievements = achievements;
        if (industryReadinessScore !== undefined) user.industryReadinessScore = industryReadinessScore;
        if (atsScoreAverage !== undefined) user.atsScoreAverage = atsScoreAverage;
        if (interviewReadinessScore !== undefined) user.interviewReadinessScore = interviewReadinessScore;
        if (careerPreferences) user.careerPreferences = careerPreferences;
        if (xp !== undefined) user.xp = xp;
        if (level !== undefined) user.level = level;
        if (badges) user.badges = badges;
        if (calendar) user.calendar = calendar;
        if (leaderboardRank !== undefined) user.leaderboardRank = leaderboardRank;

        const resumeCount = await Resume.countDocuments({ candidate: req.user.id });
        user.profileCompletionScore = calculateProfileCompletionScore(user, resumeCount);
        const updatedUser = await user.save();
        res.json(updatedUser);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Get candidate profile
// @route   GET /api/candidates/profile
// @access  Private (Candidate)
const getProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user.id)
            .populate('savedJobs')
            .populate({
                path: 'appliedJobs',
                populate: { path: 'job' }
            });
        
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.json(user);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Save a job
// @route   POST /api/candidates/saved-jobs/:id
// @access  Private (Candidate)
const saveJob = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        const jobId = req.params.id;

        if (!user.savedJobs.includes(jobId)) {
            user.savedJobs.push(jobId);
            await user.save();
        }
        res.json({ message: 'Job saved successfully', savedJobs: user.savedJobs });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Get application history
// @route   GET /api/candidates/applications
// @access  Private (Candidate)
const getApplicationHistory = async (req, res) => {
    try {
        const applications = await Application.find({ candidate: req.user.id })
            .populate('job', 'title location company')
            .populate('resume', 'fileName fileUrl');
        res.json(applications);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Get dashboard stats
// @route   GET /api/candidates/dashboard-stats
// @access  Private
const getDashboardStats = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        const applications = await Application.find({ candidate: req.user.id });
        const accepted = applications.filter(a => a.status === 'Accepted').length;
        const rejected = applications.filter(a => a.status === 'Rejected').length;
        const pending = applications.filter(a => a.status === 'Pending').length;

        res.json({
            profileCompletionScore: user.profileCompletionScore,
            industryReadinessScore: user.industryReadinessScore,
            atsScoreAverage: user.atsScoreAverage,
            interviewReadinessScore: user.interviewReadinessScore,
            applied: applications.length,
            accepted,
            rejected,
            pending,
            savedJobs: user.savedJobs.length,
            xp: user.xp,
            level: user.level,
            badges: user.badges?.length || 0,
            leaderboardRank: user.leaderboardRank
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Get timeline / recent activity
// @route   GET /api/candidates/timeline
// @access  Private
const getTimeline = async (req, res) => {
    try {
        const applications = await Application.find({ candidate: req.user.id })
            .sort({ createdAt: -1 })
            .limit(5)
            .populate('job', 'title company');
        
        const timeline = applications.map(app => ({
            id: app._id,
            icon: 'Briefcase',
            title: `Applied for ${app.job?.title} at ${app.job?.company}`,
            timestamp: app.createdAt,
            status: app.status
        }));
        
        // Could merge with other activities here if recorded

        res.json(timeline);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Get upcoming interviews
// @route   GET /api/candidates/upcoming-interviews
// @access  Private
const getUpcomingInterviews = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        const interviews = (user.calendar || []).filter(event => event.type === 'Interview' && new Date(event.date) >= new Date());
        res.json(interviews);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Get leaderboard
// @route   GET /api/candidates/leaderboard
// @access  Private
const getLeaderboard = async (req, res) => {
    try {
        const topCandidates = await User.find({ role: 'Candidate' })
            .sort({ xp: -1 })
            .limit(10)
            .select('name avatar xp level badges');
        res.json(topCandidates);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Update settings
// @route   PUT /api/candidates/settings
// @access  Private
const updateSettings = async (req, res) => {
    try {
        // Mock update settings for now
        res.json({ message: 'Settings updated successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Auto fill profile from parsed resume
// @route   PUT /api/candidates/profile/auto-fill
// @access  Private (Candidate)
const autoFillProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        const data = req.body; // Expects the confirmed JSON from the frontend
        
        // Map extracted fields to user model
        if (data.name?.value) user.name = data.name.value;
        if (data.phone?.value) user.phone = data.phone.value;
        if (data.linkedIn?.value) user.linkedin = data.linkedIn.value;
        if (data.github?.value) user.github = data.github.value;
        if (data.portfolio?.value) user.portfolio = data.portfolio.value;
        if (data.preferredRole?.value) {
            user.careerPreferences = user.careerPreferences || {};
            user.careerPreferences.desiredRoles = [data.preferredRole.value];
        }
        if (data.preferredCity?.value) {
            user.careerPreferences = user.careerPreferences || {};
            user.careerPreferences.preferredLocations = [data.preferredCity.value];
        }
        
        if (data.skills?.value) {
            user.skills = Array.from(new Set([...(user.skills || []), ...data.skills.value]));
        }
        
        if (data.experience && Array.isArray(data.experience)) {
            user.experience = data.experience.map(exp => ({
                position: exp.role || '',
                company: exp.company || '',
                location: '',
                startDate: null,
                endDate: null,
                current: exp.duration?.toLowerCase().includes('present') || false,
                description: exp.description || ''
            }));
        }

        if (data.education && Array.isArray(data.education)) {
            user.education = data.education.map(edu => ({
                institution: edu.institution || '',
                degree: edu.degree || '',
                fieldOfStudy: '',
                startDate: null,
                endDate: null,
                current: edu.year?.toLowerCase().includes('present') || false,
            }));
        }

        if (data.projects && Array.isArray(data.projects)) {
            user.projects = data.projects.map(proj => ({
                title: proj.title || '',
                description: proj.description || '',
                link: proj.link || ''
            }));
        }
        
        const resumeCount = await Resume.countDocuments({ candidate: req.user.id });
        user.profileCompletionScore = calculateProfileCompletionScore(user, resumeCount);
        await user.save();
        res.json({ success: true, message: 'Profile auto-filled successfully', user });
    } catch (error) {
        console.error('Auto-fill error:', error);
        res.status(500).json({ message: 'Server error during auto-fill' });
    }
};

// @desc    Extract and save detailed skills via AI
// @route   POST /api/candidates/skills/extract
// @access  Private (Candidate)
const extractAndSaveSkills = async (req, res) => {
    try {
        const { file_url, file_name, resumeId } = req.body;
        const user = await User.findById(req.user.id);
        
        if (!user) return res.status(404).json({ message: 'User not found' });

        let resolvedFileUrl = file_url;
        let resolvedFileName = file_name;

        if (resumeId) {
            const resume = await Resume.findOne({ _id: resumeId, candidate: req.user.id });
            if (!resume || !resume.versions?.length) {
                return res.status(404).json({ message: 'Resume not found' });
            }
            const currentVersion = resume.versions[resume.versions.length - 1];
            resolvedFileUrl = currentVersion.fileUrl;
            resolvedFileName = currentVersion.fileName;
        }

        if (!resolvedFileUrl || !resolvedFileName) {
            return res.status(400).json({ message: 'Resume file details are required' });
        }
        
        const AI_SERVICE_URL = process.env.AI_SERVICE_URL && !process.env.AI_SERVICE_URL.endsWith('/advanced') 
            ? process.env.AI_SERVICE_URL 
            : 'http://localhost:8000/api';

        const axios = require('axios');

        const [skillsResponse, parseResponse] = await Promise.allSettled([
            axios.post(`${AI_SERVICE_URL}/advanced/extract-skills`, {
                file_url: resolvedFileUrl,
                file_name: resolvedFileName,
                candidate_profile: {
                    experience: user.experience,
                    projects: user.projects,
                    github: user.github
                }
            }),
            axios.post(`${AI_SERVICE_URL}/parse`, {
                file_url: resolvedFileUrl,
                file_name: resolvedFileName
            })
        ]);

        if (skillsResponse.status === 'rejected' || !skillsResponse.value?.data?.success) {
            const detail = skillsResponse.status === 'rejected'
                ? skillsResponse.reason?.response?.data?.detail || skillsResponse.reason?.message
                : 'AI skill extraction failed';
            return res.status(500).json({ message: detail || 'AI skill extraction failed' });
        }

        user.detailedSkills = skillsResponse.value.data.data;

        let parsedData = null;
        let parsedText = '';
        if (parseResponse.status === 'fulfilled' && parseResponse.value?.data?.success) {
            parsedData = parseResponse.value.data.data;
            parsedText = buildParsedResumeText(parsedData);
            if (parsedData?.skills?.value) {
                user.skills = Array.from(new Set([...(user.skills || []), ...parsedData.skills.value]));
            }
        }

        try {
            const insightsResponse = await axios.post(`${AI_SERVICE_URL}/advanced/generate-insights`, {
                resume_data: parsedData || { text: parsedText },
                profile_data: {
                    experience: user.experience,
                    projects: user.projects,
                    education: user.education,
                    skills: user.skills
                }
            });
            if (insightsResponse.data) {
                const insights = insightsResponse.data;
                if (insights.industryReadinessScore !== undefined) {
                    user.industryReadinessScore = insights.industryReadinessScore;
                }
                if (insights.atsBreakdown) {
                    const breakdown = insights.atsBreakdown;
                    const avgATS = Math.round(
                        ((breakdown.structure?.score || 0) + 
                        (breakdown.keywords?.score || 0) + 
                        (breakdown.skills?.score || 0) + 
                        (breakdown.experience?.score || 0)) / 4
                    );
                    user.atsScoreAverage = avgATS || user.atsScoreAverage;
                }
            }
        } catch (insightErr) {
            console.error('Failed to generate insights:', insightErr.message);
        }

        const resumeCount = await Resume.countDocuments({ candidate: req.user.id });
        user.profileCompletionScore = calculateProfileCompletionScore(user, resumeCount);
        await user.save();

        return res.status(200).json({
            success: true,
            data: user.detailedSkills,
            parsedData,
            parsedText,
            profileCompletionScore: user.profileCompletionScore,
        });
    } catch (error) {
        console.error('Skill extraction error:', error);
        res.status(500).json({ message: error.response?.data?.detail || 'Server error during skill extraction' });
    }
};

function buildParsedResumeText(parsedData) {
    if (!parsedData) return '';
    const sections = [];

    if (parsedData.name?.value) sections.push(`Name: ${parsedData.name.value}`);
    if (parsedData.email?.value) sections.push(`Email: ${parsedData.email.value}`);
    if (parsedData.phone?.value) sections.push(`Phone: ${parsedData.phone.value}`);

    if (parsedData.experience?.length) {
        sections.push('\nExperience:');
        parsedData.experience.forEach((exp) => {
            sections.push(`- ${exp.role || ''} at ${exp.company || ''} (${exp.duration || ''})`);
            if (exp.description) sections.push(`  ${exp.description}`);
        });
    }

    if (parsedData.education?.length) {
        sections.push('\nEducation:');
        parsedData.education.forEach((edu) => {
            sections.push(`- ${edu.degree || ''}, ${edu.institution || ''} (${edu.year || ''})`);
        });
    }

    if (parsedData.projects?.length) {
        sections.push('\nProjects:');
        parsedData.projects.forEach((proj) => {
            sections.push(`- ${proj.title || ''}: ${proj.description || ''}`);
        });
    }

    if (parsedData.skills?.value?.length) {
        sections.push(`\nSkills: ${parsedData.skills.value.join(', ')}`);
    }

    return sections.join('\n');
}

// @desc    Compare candidate skills with job description
// @route   POST /api/candidates/skills/compare
// @access  Private (Candidate)
const compareSkills = async (req, res) => {
    try {
        const { job_description } = req.body;
        const user = await User.findById(req.user.id);
        
        if (!user || !user.detailedSkills) {
            return res.status(400).json({ message: 'User or extracted skills not found' });
        }

        const AI_SERVICE_URL = process.env.AI_SERVICE_URL && !process.env.AI_SERVICE_URL.endsWith('/advanced') 
            ? process.env.AI_SERVICE_URL 
            : 'http://localhost:8000/api';

        const axios = require('axios');
        const response = await axios.post(`${AI_SERVICE_URL}/advanced/compare-skills`, {
            candidate_skills: user.detailedSkills,
            job_description
        });

        if (response.data.success) {
            return res.status(200).json({ success: true, data: response.data.data });
        } else {
            return res.status(500).json({ message: 'AI skill comparison failed' });
        }
    } catch (error) {
        console.error('Skill comparison error:', error);
        res.status(500).json({ message: 'Server error during skill comparison' });
    }
};

module.exports = {
    updateProfile,
    getProfile,
    saveJob,
    getApplicationHistory,
    getDashboardStats,
    getTimeline,
    getUpcomingInterviews,
    getLeaderboard,
    updateSettings,
    autoFillProfile,
    extractAndSaveSkills,
    compareSkills
};

const Interview = require('../models/Interview');
const Application = require('../models/Application');
const notify = require('../utils/notify');

const ensureOwnership = async (applicationId, recruiterId) => {
    const application = await Application.findById(applicationId).populate('job');
    if (!application) {
        return { error: 'Application not found', status: 404 };
    }
    if (application.job.recruiter.toString() !== recruiterId.toString()) {
        return { error: 'Not authorized', status: 401 };
    }
    return { application };
};

// @desc    Schedule an interview for an application
// @route   POST /api/recruiters/interviews
// @access  Private (Recruiter)
const scheduleInterview = async (req, res) => {
    try {
        const { applicationId, scheduledAt, durationMinutes, mode, location, interviewers, round, notes } = req.body;

        if (!applicationId || !scheduledAt) {
            return res.status(400).json({ message: 'applicationId and scheduledAt are required' });
        }

        const { application, error, status } = await ensureOwnership(applicationId, req.user.id);
        if (error) return res.status(status).json({ message: error });

        const interview = await Interview.create({
            application: application._id,
            job: application.job._id,
            candidate: application.candidate,
            recruiter: req.user.id,
            scheduledAt,
            durationMinutes,
            mode,
            location,
            interviewers,
            round,
            notes,
        });

        application.status = 'Interviewing';
        await application.save();

        await notify({
            recipient: application.candidate,
            message: `Interview scheduled for "${application.job.title}" on ${new Date(scheduledAt).toLocaleString()}`,
            type: 'Success',
            actionUrl: `/candidate/applications/${application._id}`,
        });

        res.status(201).json(interview);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

const { ensureRecruiterData } = require('./recruiterController');

// @desc    Get interviews for the logged-in recruiter (optionally filter by job)
// @route   GET /api/recruiters/interviews?jobId=&status=
// @access  Private (Recruiter)
const getRecruiterInterviews = async (req, res) => {
    try {
        if (ensureRecruiterData) {
            await ensureRecruiterData(req.user.id);
        }
        const filter = { recruiter: req.user.id };
        if (req.query.jobId) filter.job = req.query.jobId;
        if (req.query.status) filter.status = req.query.status;

        const interviews = await Interview.find(filter)
            .populate('candidate', 'name email')
            .populate('job', 'title')
            .sort({ scheduledAt: 1 });

        res.json(interviews);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Get interviews for the logged-in candidate
// @route   GET /api/candidates/interviews
// @access  Private (Candidate)
const getCandidateInterviews = async (req, res) => {
    try {
        const interviews = await Interview.find({ candidate: req.user.id })
            .populate('job', 'title')
            .sort({ scheduledAt: 1 });

        res.json(interviews);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Update / reschedule / cancel an interview
// @route   PUT /api/recruiters/interviews/:id
// @access  Private (Recruiter)
const updateInterview = async (req, res) => {
    try {
        const interview = await Interview.findById(req.params.id).populate('job');

        if (!interview) {
            return res.status(404).json({ message: 'Interview not found' });
        }
        if (interview.recruiter.toString() !== req.user.id.toString()) {
            return res.status(401).json({ message: 'Not authorized' });
        }

        const allowedFields = [
            'scheduledAt', 'durationMinutes', 'mode', 'location',
            'interviewers', 'round', 'status', 'feedback', 'rating', 'notes'
        ];
        allowedFields.forEach((field) => {
            if (req.body[field] !== undefined) {
                interview[field] = req.body[field];
            }
        });

        await interview.save();

        if (req.body.status === 'Rescheduled' || req.body.scheduledAt) {
            await notify({
                recipient: interview.candidate,
                message: `Your interview for "${interview.job.title}" has been updated`,
                type: 'Warning',
            });
        } else if (req.body.status === 'Cancelled') {
            await notify({
                recipient: interview.candidate,
                message: `Your interview for "${interview.job.title}" was cancelled`,
                type: 'Alert',
            });
        }

        res.json(interview);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

module.exports = {
    scheduleInterview,
    getRecruiterInterviews,
    getCandidateInterviews,
    updateInterview,
};
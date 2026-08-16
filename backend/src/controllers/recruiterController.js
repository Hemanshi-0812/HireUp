<<<<<<< HEAD
const axios = require('axios');
=======
>>>>>>> origin/vedi
const Company = require('../models/Company');
const Job = require('../models/Job');
const Application = require('../models/Application');
const User = require('../models/User');
<<<<<<< HEAD
const Interview = require('../models/Interview');
const AIReport = require('../models/AIReport');
const Resume = require('../models/Resume');
const notify = require('../utils/notify');

const AI_SERVICE_URL = process.env.AI_SERVICE_URL || 'http://localhost:8000/api';

// Helper to seed rich realistic sample data for recruiters if they have no jobs/company
const ensureRecruiterData = async (recruiterId) => {
    try {
        let company = await Company.findOne({ recruiters: recruiterId });
        if (!company) {
            company = await Company.create({
                name: 'InnovateTech Solutions',
                description: 'InnovateTech Solutions is a premier technology enterprise specializing in cloud architecture, enterprise AI software, and modern web application development.',
                website: 'https://innovatetech.example.com',
                location: 'San Francisco, CA & Remote',
                logo: 'https://images.unsplash.com/photo-1549923746-c502d488b3ea?w=150',
                recruiters: [recruiterId]
            });
            await User.findByIdAndUpdate(recruiterId, { company: company._id });
        }

        let jobs = await Job.find({ recruiter: recruiterId });
        if (jobs.length === 0) {
            // Seed 4 professional jobs
            const sampleJobs = [
                {
                    title: 'Senior Full Stack Developer (MERN)',
                    description: 'We are seeking an experienced Full Stack Engineer proficient in React, Node.js, Express, and MongoDB to lead core application features.',
                    requirements: ['React', 'Node.js', 'Express', 'MongoDB', 'TypeScript', '5+ years experience'],
                    company: company._id,
                    recruiter: recruiterId,
                    location: 'Remote',
                    salaryRange: { min: 120000, max: 160000, currency: 'USD' },
                    type: 'Full-time',
                    status: 'Open'
                },
                {
                    title: 'AI & Machine Learning Specialist',
                    description: 'Join our AI R&D team to design and deploy LLM agents, candidate recommendation models, and natural language processing pipelines.',
                    requirements: ['Python', 'PyTorch', 'FastAPI', 'LLMs', 'Vector Databases', '3+ years experience'],
                    company: company._id,
                    recruiter: recruiterId,
                    location: 'San Francisco, CA',
                    salaryRange: { min: 140000, max: 185000, currency: 'USD' },
                    type: 'Full-time',
                    status: 'Open'
                },
                {
                    title: 'Lead Frontend Engineer (React)',
                    description: 'Build high-performance, accessible, and beautiful web applications for our enterprise recruitment portal.',
                    requirements: ['React', 'Tailwind CSS', 'Redux / Context', 'Vite', '4+ years experience'],
                    company: company._id,
                    recruiter: recruiterId,
                    location: 'Remote',
                    salaryRange: { min: 100000, max: 135000, currency: 'USD' },
                    type: 'Full-time',
                    status: 'Open'
                },
                {
                    title: 'DevOps & Cloud Systems Architect',
                    description: 'Manage automated CI/CD pipelines, Kubernetes container orchestration, and AWS cloud infrastructure.',
                    requirements: ['AWS', 'Docker', 'Kubernetes', 'Terraform', 'CI/CD', '5+ years experience'],
                    company: company._id,
                    recruiter: recruiterId,
                    location: 'Hybrid - New York, NY',
                    salaryRange: { min: 130000, max: 170000, currency: 'USD' },
                    type: 'Full-time',
                    status: 'Open'
                }
            ];

            jobs = await Job.insertMany(sampleJobs);
        }

        const jobIds = jobs.map(j => j._id);
        const existingAppsCount = await Application.countDocuments({ job: { $in: jobIds } });

        if (existingAppsCount === 0 && jobs.length > 0) {
            // Create 5 candidates and applications with AI match scores
            const candidateData = [
                { name: 'Alex Johnson', email: 'alex.johnson@example.com', skills: ['React', 'Node.js', 'MongoDB', 'TypeScript', 'AWS'] },
                { name: 'Sarah Miller', email: 'sarah.miller@example.com', skills: ['Python', 'PyTorch', 'FastAPI', 'Machine Learning', 'Docker'] },
                { name: 'David Chen', email: 'david.chen@example.com', skills: ['React', 'Tailwind CSS', 'Next.js', 'GraphQL', 'JavaScript'] },
                { name: 'Emma Watson', email: 'emma.watson@example.com', skills: ['AWS', 'Kubernetes', 'Docker', 'Terraform', 'Linux'] },
                { name: 'Michael Brown', email: 'michael.brown@example.com', skills: ['Node.js', 'Express', 'PostgreSQL', 'Microservices', 'Redis'] }
            ];

           const createdCandidates = [];
            const candidateResumeIds = [];
            for (let c of candidateData) {
                let existing = await User.findOne({ email: c.email });
                if (!existing) {
                    existing = await User.create({
                        name: c.name,
                        email: c.email,
                        password: 'password123',
                        role: 'Candidate',
                        skills: c.skills,
                        isApproved: true,
                        approvalStatus: 'Approved'
                    });
                }
                createdCandidates.push(existing);

                let resume = await Resume.findOne({ candidate: existing._id });
                if (!resume) {
                    resume = await Resume.create({
                        candidate: existing._id,
                        fileName: `${existing.name.replace(/\s+/g, '_')}_Resume.pdf`,
                        fileUrl: 'https://example.com/sample-resume.pdf',
                        cloudinaryId: `sample_resume_${existing._id}`,
                    });
                }
                candidateResumeIds.push(resume._id);
            }

            // Create sample applications. Index jobs with modulo so this never
            // crashes regardless of how many jobs the recruiter actually has
            // (e.g. fewer than 4 because they created some manually already).
            const jobAt = (i) => jobs[i % jobs.length]._id;
            const applications = [
                { job: jobAt(0), candidate: createdCandidates[0]._id, resume: candidateResumeIds[0], status: 'Shortlisted', notes: 'Top fit for MERN stack' },
                { job: jobAt(0), candidate: createdCandidates[2]._id, resume: candidateResumeIds[2], status: 'Interviewing', notes: 'Strong React background' },
                { job: jobAt(1), candidate: createdCandidates[1]._id, resume: candidateResumeIds[1], status: 'Interviewing', notes: 'Excellent PyTorch experience' },
                { job: jobAt(2), candidate: createdCandidates[2]._id, resume: candidateResumeIds[2], status: 'Shortlisted', notes: 'Great frontend portfolio' },
                { job: jobAt(3), candidate: createdCandidates[3]._id, resume: candidateResumeIds[3], status: 'Reviewed', notes: 'Solid AWS experience' },
                { job: jobAt(0), candidate: createdCandidates[4]._id, resume: candidateResumeIds[4], status: 'Applied', notes: 'Submitted resume' }
            ];

            const createdApps = await Application.insertMany(applications);

            // Update jobs with applicant references
            for (let app of createdApps) {
                await Job.findByIdAndUpdate(app.job, { $push: { applicants: app._id } });

                // Add sample AI reports for high match scores
                const matchScore = app.status === 'Shortlisted' ? 94 : app.status === 'Interviewing' ? 88 : 76;
                await AIReport.create({
                    applicationId: app._id,
                    jobId: app.job,
                    candidateId: app.candidate,
                    candidateMatchingScore: matchScore,
                    atsScore: matchScore + 2,
                    skillGapAnalysis: {
                        matching_skills: ['React', 'Node.js', 'TypeScript'],
                        missing_skills: app.status === 'Applied' ? ['GraphQL'] : []
                    }
                });
            }

        }

        // Ensure at least a couple of upcoming interviews exist for any
        // applications already marked "Interviewing". This is intentionally
        // decoupled from the application-seeding block above so that accounts
        // which already have applications (e.g. from an earlier run that
        // failed partway through) still get repaired instead of being
        // permanently skipped.
        const existingInterviewCount = await Interview.countDocuments({ recruiter: recruiterId });
        if (existingInterviewCount === 0) {
            const interviewingApps = await Application.find({ job: { $in: jobIds }, status: 'Interviewing' })
                .limit(2);

            if (interviewingApps.length > 0) {
                const tomorrow = new Date();
                tomorrow.setDate(tomorrow.getDate() + 1);
                tomorrow.setHours(14, 0, 0);

                const inTwoDays = new Date();
                inTwoDays.setDate(inTwoDays.getDate() + 2);
                inTwoDays.setHours(11, 30, 0);

                const interviewDefaults = [
                    {
                        scheduledAt: tomorrow,
                        durationMinutes: 45,
                        mode: 'Video',
                        location: 'https://meet.google.com/abc-hireup-tech',
                        round: 'Technical Deep Dive',
                        notes: 'Focus on System Architecture and React hooks performance',
                    },
                    {
                        scheduledAt: inTwoDays,
                        durationMinutes: 60,
                        mode: 'Video',
                        location: 'https://meet.google.com/xyz-hireup-ai',
                        round: 'Machine Learning Design Round',
                        notes: 'Evaluate LLM pipeline and vector search knowledge',
                    },
                ];

                const interviewsToCreate = interviewingApps.map((app, idx) => ({
                    application: app._id,
                    candidate: app.candidate,
                    recruiter: recruiterId,
                    job: app.job,
                    status: 'Scheduled',
                    ...interviewDefaults[idx % interviewDefaults.length],
                }));

                await Interview.insertMany(interviewsToCreate);
            }
        }
    } catch (err) {
        console.error('Auto seed recruiter data error:', err.message);
        console.error(err.stack);
    }
};
=======
>>>>>>> origin/vedi

// @desc    Create or update company profile
// @route   POST /api/recruiters/company
// @access  Private (Recruiter)
const updateCompanyProfile = async (req, res) => {
    try {
        const { name, description, website, location, logo } = req.body;
<<<<<<< HEAD

        let company = await Company.findOne({ recruiters: req.user.id });

        if (company) {
=======
        
        let company = await Company.findOne({ recruiters: req.user.id });

        if (company) {
            // Update
>>>>>>> origin/vedi
            company.name = name || company.name;
            company.description = description || company.description;
            company.website = website || company.website;
            company.location = location || company.location;
            company.logo = logo || company.logo;
            await company.save();
        } else {
<<<<<<< HEAD
=======
            // Create
>>>>>>> origin/vedi
            company = await Company.create({
                name,
                description,
                website,
                location,
                logo,
                recruiters: [req.user.id]
            });
<<<<<<< HEAD
=======
            // Update user's company ref
>>>>>>> origin/vedi
            const user = await User.findById(req.user.id);
            user.company = company._id;
            await user.save();
        }

        res.status(201).json(company);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

<<<<<<< HEAD
// @desc    Get the recruiter's company profile
// @route   GET /api/recruiters/company
// @access  Private (Recruiter)
const getCompanyProfile = async (req, res) => {
    try {
        await ensureRecruiterData(req.user.id);
        const company = await Company.findOne({ recruiters: req.user.id });
        if (!company) {
            return res.status(404).json({ message: 'No company profile found' });
        }
        res.json(company);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

=======
>>>>>>> origin/vedi
// @desc    Create a job
// @route   POST /api/recruiters/jobs
// @access  Private (Recruiter)
const createJob = async (req, res) => {
    try {
        const company = await Company.findOne({ recruiters: req.user.id });
        if (!company) {
            return res.status(400).json({ message: 'Please create a company profile first' });
        }

        const { title, description, requirements, location, salaryRange, type } = req.body;

        const job = await Job.create({
            title,
            description,
            requirements,
            company: company._id,
            recruiter: req.user.id,
            location,
            salaryRange,
            type
        });

        res.status(201).json(job);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Get recruiter's jobs
// @route   GET /api/recruiters/jobs
// @access  Private (Recruiter)
const getRecruiterJobs = async (req, res) => {
    try {
<<<<<<< HEAD
        await ensureRecruiterData(req.user.id);
=======
>>>>>>> origin/vedi
        const jobs = await Job.find({ recruiter: req.user.id }).populate('applicants');
        res.json(jobs);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Update job
// @route   PUT /api/recruiters/jobs/:id
// @access  Private (Recruiter)
const updateJob = async (req, res) => {
    try {
        const job = await Job.findById(req.params.id);
<<<<<<< HEAD

=======
        
>>>>>>> origin/vedi
        if (!job) {
            return res.status(404).json({ message: 'Job not found' });
        }

        if (job.recruiter.toString() !== req.user.id.toString()) {
            return res.status(401).json({ message: 'Not authorized to update this job' });
        }

        const updatedJob = await Job.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(updatedJob);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Delete job
// @route   DELETE /api/recruiters/jobs/:id
// @access  Private (Recruiter)
const deleteJob = async (req, res) => {
    try {
        const job = await Job.findById(req.params.id);
<<<<<<< HEAD

=======
        
>>>>>>> origin/vedi
        if (!job) {
            return res.status(404).json({ message: 'Job not found' });
        }

        if (job.recruiter.toString() !== req.user.id.toString()) {
            return res.status(401).json({ message: 'Not authorized to delete this job' });
        }

        await job.deleteOne();
        res.json({ message: 'Job removed' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Get applicants for a job
// @route   GET /api/recruiters/jobs/:id/applicants
// @access  Private (Recruiter)
const getApplicants = async (req, res) => {
    try {
        const job = await Job.findById(req.params.id);
        if (!job || job.recruiter.toString() !== req.user.id.toString()) {
            return res.status(401).json({ message: 'Not authorized' });
        }

        const applications = await Application.find({ job: req.params.id })
            .populate('candidate', 'name email education experience skills')
            .populate('resume', 'fileName fileUrl');

        res.json(applications);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

<<<<<<< HEAD
// @desc    Update application status (generic ATS workflow transition)
=======
// @desc    Update application status (e.g., schedule interview)
>>>>>>> origin/vedi
// @route   PUT /api/recruiters/applications/:id
// @access  Private (Recruiter)
const updateApplicationStatus = async (req, res) => {
    try {
        const { status, notes } = req.body;
        const application = await Application.findById(req.params.id).populate('job');

        if (!application) {
            return res.status(404).json({ message: 'Application not found' });
        }

        if (application.job.recruiter.toString() !== req.user.id.toString()) {
            return res.status(401).json({ message: 'Not authorized' });
        }

        application.status = status || application.status;
        application.notes = notes || application.notes;

        const updatedApplication = await application.save();
<<<<<<< HEAD

        if (status) {
            await notify({
                recipient: application.candidate,
                message: `Your application for "${application.job.title}" is now: ${status}`,
                type: 'Info',
                actionUrl: `/candidate/applications/${application._id}`,
            });
        }

=======
>>>>>>> origin/vedi
        res.json(updatedApplication);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

<<<<<<< HEAD
// @desc    Shortlist a candidate's application
// @route   PUT /api/recruiters/applications/:id/shortlist
// @access  Private (Recruiter)
const shortlistApplication = async (req, res) => {
    try {
        const application = await Application.findById(req.params.id).populate('job');
        if (!application) return res.status(404).json({ message: 'Application not found' });
        if (application.job.recruiter.toString() !== req.user.id.toString()) {
            return res.status(401).json({ message: 'Not authorized' });
        }

        application.status = 'Shortlisted';
        await application.save();

        await notify({
            recipient: application.candidate,
            message: `Good news! You've been shortlisted for "${application.job.title}"`,
            type: 'Success',
            actionUrl: `/candidate/applications/${application._id}`,
        });

        res.json(application);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Reject a candidate's application
// @route   PUT /api/recruiters/applications/:id/reject
// @access  Private (Recruiter)
const rejectApplication = async (req, res) => {
    try {
        const { reason } = req.body;
        const application = await Application.findById(req.params.id).populate('job');
        if (!application) return res.status(404).json({ message: 'Application not found' });
        if (application.job.recruiter.toString() !== req.user.id.toString()) {
            return res.status(401).json({ message: 'Not authorized' });
        }

        application.status = 'Rejected';
        if (reason) application.notes = reason;
        await application.save();

        await notify({
            recipient: application.candidate,
            message: `Update on your application for "${application.job.title}": not selected to proceed`,
            type: 'Alert',
            actionUrl: `/candidate/applications/${application._id}`,
        });

        res.json(application);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Get AI-ranked candidate recommendations for a job (Candidate Recommendation Engine)
// @route   GET /api/recruiters/jobs/:id/recommendations
// @access  Private (Recruiter)
const getCandidateRecommendations = async (req, res) => {
    try {
        const job = await Job.findById(req.params.id);
        if (!job || job.recruiter.toString() !== req.user.id.toString()) {
            return res.status(401).json({ message: 'Not authorized' });
        }

        const applications = await Application.find({ job: req.params.id })
            .populate('candidate', 'name email')
            .populate('resume', 'fileName fileUrl');

        const results = await Promise.all(applications.map(async (application) => {
            let report = await AIReport.findOne({ applicationId: application._id });

            if (!report) {
                try {
                    const response = await axios.post(`${AI_SERVICE_URL}/analyze`, {
                        application_id: application._id.toString(),
                        job_id: job._id.toString(),
                        resume_id: application.resume._id.toString(),
                        candidate_id: application.candidate._id.toString(),
                    });
                    report = response.data;
                } catch (err) {
                    console.error(`AI analysis failed for application ${application._id}:`, err.message);
                }
            }

            return {
                application: application._id,
                candidate: application.candidate,
                status: application.status,
                matchPercentage: report ? (report.candidateMatchingScore ?? report.candidate_matching_score ?? 0) : null,
                atsScore: report ? (report.atsScore ?? report.ats_score ?? null) : null,
                skillGap: report ? (report.skillGapAnalysis ?? report.skill_gap_analysis ?? null) : null,
            };
        }));

        results.sort((a, b) => (b.matchPercentage ?? -1) - (a.matchPercentage ?? -1));

        res.json(results);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Recruiter dashboard summary stats
// @route   GET /api/recruiters/dashboard
// @access  Private (Recruiter)
const getDashboardStats = async (req, res) => {
    try {
        await ensureRecruiterData(req.user.id);
        const jobs = await Job.find({ recruiter: req.user.id }).select('_id title status applicants');
        const jobIds = jobs.map(j => j._id);

        const [applications, upcomingInterviews] = await Promise.all([
            Application.find({ job: { $in: jobIds } }).select('status job'),
            Interview.find({ recruiter: req.user.id, scheduledAt: { $gte: new Date() }, status: 'Scheduled' })
                .populate('job', 'title')
                .populate('candidate', 'name')
                .sort({ scheduledAt: 1 })
                .limit(5),
        ]);

        const statusCounts = applications.reduce((acc, app) => {
            acc[app.status] = (acc[app.status] || 0) + 1;
            return acc;
        }, {});

        res.json({
            totalJobs: jobs.length,
            openJobs: jobs.filter(j => j.status === 'Open').length,
            totalApplicants: applications.length,
            applicationsByStatus: statusCounts,
            upcomingInterviews,
            recentJobs: jobs.slice(-5).reverse(),
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

module.exports = {
    ensureRecruiterData,
    updateCompanyProfile,
    getCompanyProfile,
=======
module.exports = {
    updateCompanyProfile,
>>>>>>> origin/vedi
    createJob,
    getRecruiterJobs,
    updateJob,
    deleteJob,
    getApplicants,
<<<<<<< HEAD
    updateApplicationStatus,
    shortlistApplication,
    rejectApplication,
    getCandidateRecommendations,
    getDashboardStats,
};
=======
    updateApplicationStatus
};
>>>>>>> origin/vedi

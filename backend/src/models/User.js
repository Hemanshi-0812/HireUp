const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
    },
    role: {
        type: String,
        enum: ['Candidate', 'Admin', 'Employer', 'Recruiter'],
        default: 'Candidate',
    },
    isEmailVerified: {
        type: Boolean,
        default: false,
    },
    emailVerificationOTP: String,
    emailVerificationOTPExpire: Date,
    resetPasswordToken: String,
    resetPasswordExpire: Date,
    loginAttempts: {
        type: Number,
        required: true,
        default: 0
    },
    lockUntil: Date,
    refreshToken: String,
    avatar: {
        type: String,
        default: 'https://icon-library.com/images/anonymous-avatar-icon/anonymous-avatar-icon-25.jpg',
    },
    bio: String,
    phone: String,
    github: String,
    linkedin: String,
    portfolio: String,
    location: String,
    googleId: String,
    twoFactorSecret: String,
    isTwoFactorEnabled: { type: Boolean, default: false },
    // Candidate Profile Fields
    education: [{
        institution: String,
        degree: String,
        fieldOfStudy: String,
        startDate: Date,
        endDate: Date,
        current: Boolean,
    }],
    experience: [{
        company: String,
        position: String,
        location: String,
        startDate: Date,
        endDate: Date,
        current: Boolean,
        description: String,
    }],
    projects: [{
        title: String,
        description: String,
        link: String,
        startDate: Date,
        endDate: Date,
    }],
    skills: [String],
    detailedSkills: [{
        name: String,
        category: { 
            type: String, 
            enum: ['Programming', 'Frontend', 'Backend', 'Database', 'Cloud', 'AI', 'ML', 'DevOps', 'Soft Skills'] 
        },
        confidence: Number,
        experienceLevel: {
            type: String,
            enum: ['Beginner', 'Intermediate', 'Expert']
        },
        source: [String],
        marketDemand: {
            type: String,
            enum: ['High', 'Medium', 'Low']
        },
        salaryImpact: String, // e.g. "+15%" or "High"
    }],
    certifications: [{
        name: String,
        issuingOrganization: String,
        issueDate: Date,
        expirationDate: Date,
    }],
    languages: [{
        language: String,
        proficiency: {
            type: String,
            enum: ['Basic', 'Conversational', 'Fluent', 'Native'],
        }
    }],
    achievements: [String],
    savedJobs: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Job'
    }],
    appliedJobs: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Application'
    }],
    profileCompletionScore: {
        type: Number,
        default: 0
    },
    industryReadinessScore: {
        type: Number,
        default: 0
    },
    atsScoreAverage: {
        type: Number,
        default: 0
    },
    interviewReadinessScore: {
        type: Number,
        default: 0
    },
    careerPreferences: {
        openToWork: { type: Boolean, default: false },
        openToWorkVisibility: { 
            type: String, 
            enum: ['All recruiters', 'Only companies I apply to'], 
            default: 'All recruiters' 
        },
        desiredRoles: [String],
        preferredLocations: [String],
        jobTypes: [String], // Remote, Hybrid, On-site, Full-time, etc.
        expectedSalary: String,
        industriesOfInterest: [String],
        availability: {
            type: String,
            enum: ['Immediate', '15 days', '30 days', '60+ days'],
            default: 'Immediate'
        }
    },
    privacySettings: {
        profileVisibility: {
            type: String,
            enum: ['Public', 'Private', 'Hidden from specific companies'],
            default: 'Public'
        },
        hiddenCompanies: [String], // Store company names or IDs
        resumeDownloadPermission: {
            type: String,
            enum: ['Anyone who views profile', 'Only companies I\'ve applied to', 'Nobody'],
            default: 'Anyone who views profile'
        },
        hideSalaryExpectations: { type: Boolean, default: false },
        hideCurrentEmployer: { type: Boolean, default: false }
    },
    notificationPreferences: {
        jobRecommendations: { email: { type: Boolean, default: true }, push: { type: Boolean, default: true }, sms: { type: Boolean, default: false } },
        applicationUpdates: { email: { type: Boolean, default: true }, push: { type: Boolean, default: true }, sms: { type: Boolean, default: false } },
        recruiterMessages: { email: { type: Boolean, default: true }, push: { type: Boolean, default: true }, sms: { type: Boolean, default: false } },
        interviewReminders: { email: { type: Boolean, default: true }, push: { type: Boolean, default: true }, sms: { type: Boolean, default: true } },
        savedSearchAlerts: { email: { type: Boolean, default: true }, push: { type: Boolean, default: false }, sms: { type: Boolean, default: false } },
        marketingEmails: { email: { type: Boolean, default: false }, push: { type: Boolean, default: false }, sms: { type: Boolean, default: false } },
        digestFrequency: {
            type: String,
            enum: ['Instant', 'Daily', 'Weekly', 'Off'],
            default: 'Instant'
        }
    },
    // Candidate Gamification & Tracking
    xp: { type: Number, default: 0 },
    level: { type: Number, default: 1 },
    badges: [{
        name: String,
        icon: String,
        description: String,
        earnedAt: { type: Date, default: Date.now }
    }],
    calendar: [{
        title: String,
        type: { type: String, enum: ['Interview', 'Deadline', 'Event', 'Meeting'] },
        date: Date,
        time: String,
        company: String,
        link: String
    }],
    leaderboardRank: { type: Number },
}, {
    timestamps: true,
});

// Hash password before saving
userSchema.pre('save', async function () {
    if (!this.isModified('password')) {
        return;
    }
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
});

// Match user entered password to hashed password in database
userSchema.methods.matchPassword = async function (enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
};

const User = mongoose.model('User', userSchema);
module.exports = User;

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
        enum: ['Candidate', 'Recruiter', 'Admin'],
        default: 'Candidate',
    },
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
<<<<<<< HEAD
    // Recruiter Approval & Management
    isApproved: {
        type: Boolean,
        default: function () {
            return this.role !== 'Recruiter';
        }
    },
    approvalStatus: {
        type: String,
        enum: ['Pending', 'Approved', 'Rejected'],
        default: function () {
            return this.role === 'Recruiter' ? 'Pending' : 'Approved';
        }
    },
=======
>>>>>>> origin/vedi
    // Recruiter Fields
    company: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Company'
    }
}, {
    timestamps: true,
});

// Hash password before saving
<<<<<<< HEAD
userSchema.pre('save', async function () {
    if (!this.isModified('password')) {
        return;
=======
userSchema.pre('save', async function (next) {
    if (!this.isModified('password')) {
        next();
>>>>>>> origin/vedi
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

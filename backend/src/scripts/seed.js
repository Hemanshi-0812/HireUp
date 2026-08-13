const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('../models/User');
const Company = require('../models/Company');
const Job = require('../models/Job');
const Notification = require('../models/Notification');
const Application = require('../models/Application');
const Resume = require('../models/Resume');
const AIReport = require('../models/AIReport');
const Category = require('../models/Category');
const Skill = require('../models/Skill');
const Location = require('../models/Location');
const Interview = require('../models/Interview');
const connectDB = require('../config/db');

dotenv.config();

const clearCollections = async () => {
    await User.deleteMany();
    await Company.deleteMany();
    await Job.deleteMany();
    await Notification.deleteMany();
    await Application.deleteMany();
    await Resume.deleteMany();
    await AIReport.deleteMany();
    await Category.deleteMany();
    await Skill.deleteMany();
    await Location.deleteMany();
    await Interview.deleteMany();
};

const importData = async () => {
    try {
        await connectDB();
        await clearCollections();
        console.log('Data cleared.');

        // 1. Create Users
        // NOTE: created one at a time with User.create() (not insertMany) so the
        // pre('save') password-hashing hook actually runs. insertMany() skips
        // document middleware entirely, which would leave these passwords in plain text.
        const admin = await User.create({
            name: 'Admin User',
            email: 'admin@example.com',
            password: 'password123',
            role: 'Admin'
        });

        const recruiter = await User.create({
            name: 'Recruiter One',
            email: 'recruiter@example.com',
            password: 'password123',
            role: 'Recruiter'
        });

        const recruiter2 = await User.create({
            name: 'Priya Sharma',
            email: 'priya.recruiter@example.com',
            password: 'password123',
            role: 'Recruiter'
        });

        const candidate = await User.create({
            name: 'Candidate One',
            email: 'candidate@example.com',
            password: 'password123',
            role: 'Candidate',
            skills: ['JavaScript', 'React', 'Node.js'],
            experience: [{
                company: 'Tech Corp',
                position: 'Frontend Developer',
                location: 'Remote',
                startDate: new Date('2020-01-01'),
                endDate: new Date('2022-01-01'),
                current: false,
                description: 'Developed scalable UI components.'
            }]
        });

        const candidate2 = await User.create({
            name: 'Rahul Verma',
            email: 'rahul.candidate@example.com',
            password: 'password123',
            role: 'Candidate',
            skills: ['Python', 'Django', 'PostgreSQL'],
            experience: [{
                company: 'DataWorks',
                position: 'Backend Developer',
                location: 'Pune, India',
                startDate: new Date('2021-06-01'),
                current: true,
                description: 'Building REST APIs and data pipelines.'
            }]
        });

        const candidate3 = await User.create({
            name: 'Sneha Iyer',
            email: 'sneha.candidate@example.com',
            password: 'password123',
            role: 'Candidate',
            skills: ['UI/UX Design', 'Figma', 'HTML/CSS']
        });

        // 2. Create Companies
        const company = await Company.create({
            name: 'InnovateTech',
            description: 'A leading software company',
            website: 'https://innovatetech.example.com',
            location: 'San Francisco, CA',
            recruiters: [recruiter._id]
        });

        const company2 = await Company.create({
            name: 'BrightWorks Solutions',
            description: 'Product-first company building tools for remote teams.',
            website: 'https://brightworks.example.com',
            location: 'Bengaluru, India',
            recruiters: [recruiter2._id]
        });

        // Update Recruiters' company ref
        recruiter.company = company._id;
        await recruiter.save();
        recruiter2.company = company2._id;
        await recruiter2.save();

        // 3. Create Jobs
        const job1 = await Job.create({
            title: 'Senior Full Stack Developer',
            description: 'Looking for an experienced developer with MERN stack expertise.',
            requirements: ['React', 'Node.js', 'MongoDB', 'Express', '5+ years experience'],
            company: company._id,
            recruiter: recruiter._id,
            location: 'Remote',
            salaryRange: { min: 100000, max: 150000, currency: 'USD' },
            type: 'Full-time'
        });

        const job2 = await Job.create({
            title: 'Backend Engineer (Python)',
            description: 'Own our core APIs and data pipelines end to end.',
            requirements: ['Python', 'Django', 'PostgreSQL', '2+ years experience'],
            company: company2._id,
            recruiter: recruiter2._id,
            location: 'Bengaluru, India',
            salaryRange: { min: 800000, max: 1400000, currency: 'INR' },
            type: 'Full-time'
        });

        await Job.create({
            title: 'Product Designer (Contract)',
            description: 'Design flows and interfaces for our web dashboard.',
            requirements: ['Figma', 'UI/UX Design', 'Design systems'],
            company: company2._id,
            recruiter: recruiter2._id,
            location: 'Remote',
            salaryRange: { min: 500000, max: 900000, currency: 'INR' },
            type: 'Contract'
        });

        // 4. Applications (link candidates to jobs)
        const application1 = await Application.create({
            job: job1._id,
            candidate: candidate._id,
            resume: (await Resume.create({
                candidate: candidate._id,
                fileUrl: '/uploads/resumes/sample-resume.pdf',
                fileName: 'candidate-one-resume.pdf',
                filePath: 'uploads/resumes/sample-resume.pdf',
            }))._id,
            status: 'Reviewed',
        });

        await Application.create({
            job: job2._id,
            candidate: candidate2._id,
            resume: (await Resume.create({
                candidate: candidate2._id,
                fileUrl: '/uploads/resumes/sample-resume-2.pdf',
                fileName: 'rahul-verma-resume.pdf',
                filePath: 'uploads/resumes/sample-resume-2.pdf',
            }))._id,
            status: 'Applied',
        });

        job1.applicants.push(application1._id);
        await job1.save();

        // 5. Notifications so the Dashboard/Notifications pages aren't empty right after a fresh seed
        await Notification.create([
            {
                recipient: admin._id,
                message: 'Welcome to HireUp — your admin dashboard is ready.',
                type: 'Success',
            },
            {
                recipient: admin._id,
                message: 'A new company, InnovateTech, has been added to the platform.',
                type: 'Info',
            },
            {
                recipient: admin._id,
                message: 'Candidate One applied to Senior Full Stack Developer.',
                type: 'Info',
            },
        ]);

        // 6. Categories
        const [catEngineering, catDesign, catData] = await Category.create([
            { name: 'Engineering', slug: 'engineering', description: 'Software & infrastructure roles' },
            { name: 'Design', slug: 'design', description: 'Product & visual design roles' },
            { name: 'Data', slug: 'data', description: 'Data analysis & data engineering roles' },
        ]);

        // 7. Skills (linked to categories)
        await Skill.create([
            { name: 'React', category: catEngineering._id },
            { name: 'Node.js', category: catEngineering._id },
            { name: 'Python', category: catEngineering._id },
            { name: 'MongoDB', category: catData._id },
            { name: 'Figma', category: catDesign._id },
            { name: 'UI/UX Design', category: catDesign._id },
        ]);

        // 8. Locations
        await Location.create([
            { city: 'San Francisco', state: 'California', country: 'USA' },
            { city: 'Bengaluru', state: 'Karnataka', country: 'India' },
            { city: 'Pune', state: 'Maharashtra', country: 'India' },
            { city: 'Remote', country: 'Global' },
        ]);

        // 9. Interviews
        await Interview.create({
            application: application1._id,
            job: job1._id,
            candidate: candidate._id,
            recruiter: recruiter._id,
            scheduledAt: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // 3 days from now
            mode: 'online',
            meetingLink: 'https://meet.google.com/sample-link',
            status: 'scheduled',
        });

        console.log('Sample Data Imported successfully!');
        console.log('----------------------------------------');
        console.log('Login credentials (all passwords: password123):');
        console.log('  Admin:      admin@example.com');
        console.log('  Recruiter:  recruiter@example.com');
        console.log('  Recruiter:  priya.recruiter@example.com');
        console.log('  Candidate:  candidate@example.com');
        console.log('  Candidate:  rahul.candidate@example.com');
        console.log('  Candidate:  sneha.candidate@example.com');
        console.log('----------------------------------------');
        process.exit();
    } catch (error) {
        console.error('Error importing data:', error);
        process.exit(1);
    }
};

const destroyData = async () => {
    try {
        await connectDB();
        await clearCollections();
        console.log('Data Destroyed!');
        process.exit();
    } catch (error) {
        console.error('Error destroying data:', error);
        process.exit(1);
    }
};

if (process.argv[2] === '-d') {
    destroyData();
} else {
    importData();
}

const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('../models/User');
const Company = require('../models/Company');
const Job = require('../models/Job');
const connectDB = require('../config/db');

dotenv.config();

const importData = async () => {
    try {
        await connectDB();

        await User.deleteMany();
        await Company.deleteMany();
        await Job.deleteMany();

        console.log('Data cleared.');

        // 1. Create Users
        const users = [
            {
                name: 'Admin User',
                email: 'admin@example.com',
                password: 'password123',
                role: 'Admin'
            },
            {
                name: 'Recruiter One',
                email: 'recruiter@example.com',
                password: 'password123',
                role: 'Recruiter'
            },
            {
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
            }
        ];

        const createdUsers = await User.insertMany(users);
        const recruiterId = createdUsers[1]._id;

        // 2. Create Company
        const company = await Company.create({
            name: 'InnovateTech',
            description: 'A leading software company',
            website: 'https://innovatetech.example.com',
            location: 'San Francisco, CA',
            recruiters: [recruiterId]
        });

        // Update Recruiter's company ref
        await User.findByIdAndUpdate(recruiterId, { company: company._id });

        // 3. Create Job
        await Job.create({
            title: 'Senior Full Stack Developer',
            description: 'Looking for an experienced developer with MERN stack expertise.',
            requirements: ['React', 'Node.js', 'MongoDB', 'Express', '5+ years experience'],
            company: company._id,
            recruiter: recruiterId,
            location: 'Remote',
            salaryRange: { min: 100000, max: 150000, currency: 'USD' },
            type: 'Full-time'
        });

        console.log('Sample Data Imported successfully!');
        process.exit();
    } catch (error) {
        console.error('Error importing data:', error);
        process.exit(1);
    }
};

if (process.argv[2] === '-d') {
    // Just delete data
    const destroyData = async () => {
        try {
            await connectDB();
            await User.deleteMany();
            await Company.deleteMany();
            await Job.deleteMany();
            console.log('Data Destroyed!');
            process.exit();
        } catch (error) {
            console.error('Error destroying data:', error);
            process.exit(1);
        }
    };
    destroyData();
} else {
    importData();
}

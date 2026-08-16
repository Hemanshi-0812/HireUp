const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const User = require('../models/User');
const { ensureRecruiterData } = require('../controllers/recruiterController');
const Job = require('../models/Job');
const Application = require('../models/Application');
const Interview = require('../models/Interview');

const check = async () => {
    await mongoose.connect(process.env.MONGODB_URI);
    const vedi = await User.findOne({ email: 'tg.vedidhameliya1@gmail.com' });
    console.log('Vedi ID:', vedi?._id);

    if (vedi) {
        await ensureRecruiterData(vedi._id);

        const jobs = await Job.find({ recruiter: vedi._id });
        console.log('Jobs count:', jobs.length);

        const jobIds = jobs.map(j => j._id);
        const apps = await Application.find({ job: { $in: jobIds } });
        console.log('Apps count:', apps.length);
        const statusCounts = apps.reduce((acc, a) => {
            acc[a.status] = (acc[a.status] || 0) + 1;
            return acc;
        }, {});
        console.log('Apps by status:', statusCounts);

        const ivs = await Interview.find({ recruiter: vedi._id });
        console.log('Interviews count:', ivs.length);
    }
    process.exit();
};

check();
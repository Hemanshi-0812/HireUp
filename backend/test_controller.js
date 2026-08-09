require('dotenv').config();
const mongoose = require('mongoose');
const { extractSkills } = require('./src/controllers/skillAnalyticsController');

mongoose.connect(process.env.MONGO_URI).then(async () => {
    console.log("Connected to MongoDB");
    const req = {
        params: { id: "6a76dbe546448b352d78bdf9" },
        user: { id: null }, // Wait, if I don't know the candidate ID, I can't find it easily if the query uses `candidate: req.user.id`.
        query: { force: 'true' }
    };
    
    // Let's find the resume to see who the candidate is!
    const Resume = require('./src/models/Resume');
    const resume = await Resume.findById("6a76dbe546448b352d78bdf9");
    if (!resume) {
        console.error("Resume not found with ID 6a76dbe546448b352d78bdf9");
        process.exit(1);
    }
    
    req.user.id = resume.candidate;
    
    const res = {
        status: (code) => { console.log("Status:", code); return res; },
        json: (data) => { console.log("Response:", JSON.stringify(data, null, 2)); process.exit(0); }
    };
    
    try {
        await extractSkills(req, res);
    } catch (e) {
        console.error("Caught error:", e);
        process.exit(1);
    }
});

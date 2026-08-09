require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./src/models/User');
const ResumeAnalysis = require('./src/models/ResumeAnalysis');

mongoose.connect(process.env.MONGO_URI).then(async () => {
    const user = await User.findOne({}); 
    if (!user) {
       console.log("No user"); process.exit();
    }
    const analyses = await ResumeAnalysis.find();
    console.log("Analyses:", analyses.length);
    console.log("User ATS:", user.atsScoreAverage);
    console.log("User Readiness:", user.industryReadinessScore);
    process.exit();
});

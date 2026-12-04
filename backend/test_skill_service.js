require('dotenv').config();
const { extractSkillsFromResume } = require('./src/services/aiSkillService');
extractSkillsFromResume("I am a software engineer with 5 years of experience in JavaScript, React, and Node.js. I have deployed on AWS.")
    .then(skills => console.log("Success:", JSON.stringify(skills, null, 2)))
    .catch(err => console.error("Error:", err));

require('dotenv').config();
const { extractSkillsFromResume } = require('./src/services/aiSkillService');
async function test() {
    try {
        const skills = await extractSkillsFromResume("Experienced software engineer with 5 years of React and Node.js");
        console.log("Success:", skills);
    } catch(err) {
        console.error("AI Error:", err.message);
        if (err.response) console.error(err.response.data);
    }
}
test();

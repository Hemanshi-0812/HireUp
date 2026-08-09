require('dotenv').config();
const { generateQuestionsBatch } = require('./src/services/aiInterviewService');

async function test() {
    try {
        const res = await generateQuestionsBatch('Technical', '1-3 Year', 'Mock Interview', 'Product-based');
        console.log(JSON.stringify(res, null, 2));
    } catch (e) {
        console.error("Caught error:", e);
    }
}
test();

require('dotenv').config();
const { GoogleGenerativeAI } = require('@google/generative-ai');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({
    model: "gemini-flash-latest",
    generationConfig: { responseMimeType: "application/json" }
});

async function test() {
    try {
        const result = await model.generateContent("Return JSON with {\"message\": \"hello\"}");
        console.log("gemini-flash-latest:", result.response.text());
    } catch (e) {
        console.error("gemini-flash-latest Error:", e.message);
    }
}
test();

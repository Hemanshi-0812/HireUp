require('dotenv').config();
const OpenAI = require('openai');

async function run() {
    try {
        const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
        const completion = await openai.chat.completions.create({
            model: "gpt-3.5-turbo",
            messages: [{ role: "user", content: "Hello" }]
        });
        console.log("Success:", completion.choices[0].message.content);
    } catch (e) {
        console.error("OpenAI Error:", e.message);
    }
}
run();

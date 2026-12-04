require('dotenv').config();
const OpenAI = require('openai');

async function testOpenAI() {
    try {
        const openai = new OpenAI({ apiKey: 'sk-dummy-key-12345' });
        console.log("Sending request to OpenAI with dummy key...");
        const completion = await openai.chat.completions.create({
            model: "gpt-3.5-turbo",
            messages: [{ role: "user", content: "Test" }]
        });
        console.log(completion);
    } catch (error) {
        console.error("Caught expected error from OpenAI:", error.message);
    }
}
testOpenAI();

require('dotenv').config();
const { OpenAI } = require('openai');

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
});

async function test() {
    try {
        const response = await openai.chat.completions.create({
            model: "gpt-3.5-turbo",
            messages: [{ role: "user", content: "Say hello in JSON format, e.g. { \"message\": \"hello\" }" }],
            response_format: { type: "json_object" }
        });
        console.log(response.choices[0].message.content);
    } catch (e) {
        console.error("OpenAI Error:", e.message);
    }
}
test();

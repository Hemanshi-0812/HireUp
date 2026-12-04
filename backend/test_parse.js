const axios = require('axios');

async function testParse() {
    try {
        console.log("Calling python parser directly...");
        const response = await axios.post('http://localhost:8000/api/parse-resume', {
            resume_url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf"
        });
        console.log("Success! Output:", JSON.stringify(response.data, null, 2));
    } catch (e) {
        console.error("Parser Error:", e.response ? e.response.data : e.message);
    }
}
testParse();

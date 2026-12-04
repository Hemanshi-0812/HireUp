const axios = require('axios');
const API = 'http://127.0.0.1:5173/api';

async function testAll() {
    let token;
    try {
        const res = await axios.post('http://127.0.0.1:5001/api/auth/register', {
            name: 'Test', email: 'test' + Date.now() + '@a.com', password: 'password123', role: 'Candidate'
        });
        token = res.data.token;
    } catch (e) {
        console.error("Register failed.");
        return;
    }
    const headers = { Authorization: `Bearer ${token}` };

    console.log("=== 1. Career Assistant (POST /api/advanced-ai/career-advice) ===");
    try {
        const res = await axios.post(`${API}/advanced-ai/career-advice`, { message: "Hello" }, { headers });
        console.log("Status:", res.status);
        console.log("Response:", res.data);
    } catch (e) {
        console.log("Status:", e.response?.status);
        console.log("Response:", e.response?.data);
    }
}
testAll();

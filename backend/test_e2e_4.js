const axios = require('axios');
const API = 'http://127.0.0.1:5173/api';

async function testAll() {
    const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjZhNzA4ZjI1YjMzYzMzNzQ1YzAwODM1YSIsImlhdCI6MTc4NTc2MTU3OSwiZXhwIjoxNzg1NzYyNDc5fQ.RgnmfTqDT1xdFINdUTwjiRmVptaVGL5cnUAQjl3NnMM";
    const headers = { Authorization: `Bearer ${token}` };

    console.log("=== 1. AI Insights (GET /api/advanced-ai/insights) ===");
    try {
        const res = await axios.get(`${API}/advanced-ai/insights`, { headers });
        console.log("Status:", res.status);
        console.log("Response:", typeof res.data === 'string' ? res.data.substring(0,50) : Object.keys(res.data));
    } catch (e) {
        console.log("Status:", e.response?.status);
        console.log("Response:", e.response?.data);
    }

    console.log("\n=== 2. Career Assistant (POST /api/advanced-ai/career-advice) ===");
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

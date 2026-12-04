const axios = require('axios');
const API = 'http://localhost:5173/api';
async function testAll() {
    let token;
    try {
        const rand = Date.now();
        const res = await axios.post(`${API}/auth/register`, {
            name: "Test User",
            email: `test${rand}@example.com`,
            password: "password123",
            role: "Candidate"
        });
        token = res.data.token;
    } catch (e) {
        console.error("Register failed:", e.response ? e.response.data : e.message);
        return;
    }
    const headers = { Authorization: `Bearer ${token}` };

    console.log("=== AI Insights (GET /api/advanced-ai/insights) ===");
    try {
        const res = await axios.get(`${API}/advanced-ai/insights`, { headers });
        console.log("Status:", res.status);
    } catch (e) {
        console.log("Status:", e.response ? e.response.status : "Network Error");
        console.log("Response:", e.response ? e.response.data : e.message);
    }
}
testAll();

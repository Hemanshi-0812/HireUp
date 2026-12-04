const axios = require('axios');
const fs = require('fs');

const API = 'http://localhost:5173/api'; // proxy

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
        console.log("Registered & got token.");
    } catch (e) {
        console.error("Register failed:", e.response ? e.response.data : e.message);
        return;
    }

    const headers = { Authorization: `Bearer ${token}` };

    console.log("\n=== 1. Career Assistant (POST /api/advanced-ai/career-advice) ===");
    try {
        const res = await axios.post(`${API}/advanced-ai/career-advice`, { message: "Hello" }, { headers });
        console.log("Status:", res.status);
        console.log("Response:", res.data);
    } catch (e) {
        console.log("Status:", e.response ? e.response.status : "Network Error");
        console.log("Response:", e.response ? e.response.data : e.message);
    }
}
testAll();

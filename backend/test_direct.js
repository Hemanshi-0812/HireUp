const axios = require('axios');
const API = 'http://localhost:5001/api';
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
        console.log("Registered:", res.data);
    } catch (e) {
        console.error("Register failed:", e.response ? e.response.data : e.message);
        return;
    }
}
testAll();

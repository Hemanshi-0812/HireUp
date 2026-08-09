const axios = require('axios');
const FormData = require('form-data');
const fs = require('fs');

const API = 'http://127.0.0.1:5001/api';

async function testUpload() {
    let token;
    try {
        const res = await axios.post(`${API}/auth/register`, {
            name: 'Test', email: 'test' + Date.now() + '@a.com', password: 'password123', role: 'Candidate'
        });
        token = res.data.token;
    } catch (e) {
        console.error("Register failed");
        return;
    }
    
    // Create dummy pdf
    fs.writeFileSync('dummy.pdf', 'Dummy PDF content for python parser to extract');

    const form = new FormData();
    form.append('file', fs.createReadStream('dummy.pdf'));

    console.log("=== 3. Resume Parse (POST /api/resumes/upload) ===");
    try {
        const res = await axios.post(`${API}/resumes/upload`, form, {
            headers: { 
                ...form.getHeaders(),
                Authorization: `Bearer ${token}` 
            }
        });
        console.log("Status:", res.status);
        console.log("Parsed Data Returned:", Object.keys(res.data.parsedData || {}));
    } catch (e) {
        console.log("Error Status:", e.response?.status);
        console.log("Error Response:", e.response?.data);
    }
}
testUpload();

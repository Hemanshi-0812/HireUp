const axios = require('axios');
const FormData = require('form-data');
const fs = require('fs');
const jwt = require('jsonwebtoken');

const API = 'http://127.0.0.1:5001/api';
// Use the secret from .env
const token = jwt.sign({ id: '64a2f8b5f3a9e1d8a4b2c1f0' }, 'HireUp@2026#JWT$Secret987654321', { expiresIn: '1d' });

async function testUpload() {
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

const jwt = require('jsonwebtoken');
require('dotenv').config();
const token = jwt.sign({ id: '6a75fd38f150b6d7f2194dea', role: 'recruiter' }, process.env.JWT_SECRET);
fetch('http://localhost:5001/api/recruiter/profile', {
    headers: { 'Authorization': `Bearer ${token}` }
}).then(res => res.json()).then(console.log);

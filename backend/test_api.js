const express = require('express');
const { careerAdvice } = require('./src/controllers/advancedAiController');

// Mock request and response
const req = {
    user: { id: "64a2f8b5f3a9e1d8a4b2c1f0" }, // Mock User ID
    body: { message: "Hello" }
};
const res = {
    status: function(s) { this.statusCode = s; return this; },
    json: function(data) { console.log(`Response [${this.statusCode || 200}]:`, data); }
};

// Mock User model temporarily
const User = require('./src/models/User');
User.findById = async () => ({ skills: ["JavaScript"] });

console.log("--- TEST 1: Missing API Key ---");
process.env.OPENAI_API_KEY = "";
careerAdvice(req, res).then(() => {
    console.log("\n--- TEST 2: Invalid API Key ---");
    process.env.OPENAI_API_KEY = "sk-invalid-key-123";
    careerAdvice(req, res);
});

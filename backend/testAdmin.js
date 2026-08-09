require('dotenv').config({ path: __dirname + '/../.env' });
const mongoose = require('mongoose');
const Admin = require('./src/models/Admin');
const connectDB = require('./src/config/db');

const testAdmin = async () => {
    await connectDB();
    const admin = await Admin.findOne({ email: 'admin@hireup.com' });
    if (!admin) {
        console.log("Admin not found in DB.");
    } else {
        console.log("Admin found:", admin.email);
        console.log("Hashed password in DB:", admin.password);
        const isMatch = await admin.matchPassword('adminpassword');
        console.log("Password matches 'adminpassword':", isMatch);
    }
    process.exit();
};

testAdmin();

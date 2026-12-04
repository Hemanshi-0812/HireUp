require('dotenv').config({ path: __dirname + '/../../.env' });
const mongoose = require('mongoose');
const Admin = require('../models/Admin');
const connectDB = require('../config/db');

const seedAdmin = async () => {
    try {
        await connectDB();

        const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;

        if (!ADMIN_EMAIL || !ADMIN_PASSWORD) {
            console.error('Error: ADMIN_EMAIL and ADMIN_PASSWORD must be defined in .env');
            process.exit(1);
        }

        const existingAdmin = await Admin.findOne({ email: ADMIN_EMAIL });
        if (existingAdmin) {
            console.log('Admin already exists. Skipping seed.');
            process.exit(0);
        }

        const admin = new Admin({
            name: ADMIN_NAME || 'Super Admin',
            email: ADMIN_EMAIL,
            password: ADMIN_PASSWORD,
            role: 'admin'
        });

        await admin.save();
        console.log('Admin user seeded successfully!');
        process.exit(0);
    } catch (error) {
        console.error('Error seeding admin:', error);
        process.exit(1);
    }
};

seedAdmin();

const mongoose = require('mongoose');

const connectDB = async () => {
    try {
<<<<<<< HEAD
        const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/hireup';
        const conn = await mongoose.connect(uri, {
            serverSelectionTimeoutMS: 5000
        });
        console.log(`MongoDB Connected: ${conn.connection.host}`);
        
        // Auto-seed default Admin if none exists
        const User = require('../models/User');
        const bcrypt = require('bcryptjs');
        const adminExists = await User.findOne({ role: 'Admin' });
        if (!adminExists) {
            const hash = await bcrypt.hash('password123', 10);
            await User.create({
                name: 'System Admin',
                email: 'admin@example.com',
                password: hash,
                role: 'Admin',
                isApproved: true,
                approvalStatus: 'Approved'
            });
            console.log('✅ Default Admin account created (admin@example.com / password123)');
        }
    } catch (error) {
        console.warn(`MongoDB Connection Warning: ${error.message}. Server running with fallback memory mode.`);
=======
        const conn = await mongoose.connect(process.env.MONGODB_URI, {
            // Options are no longer required in Mongoose 6+ but keeping structure clean
        });
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
>>>>>>> origin/vedi
    }
};

module.exports = connectDB;

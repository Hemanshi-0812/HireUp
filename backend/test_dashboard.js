require('dotenv').config();
const mongoose = require('mongoose');
const { getCandidateDashboardData } = require('./src/controllers/dashboardController');

mongoose.connect(process.env.MONGO_URI).then(async () => {
    const User = require('./src/models/User');
    const user = await User.findOne({});
    
    if (!user) {
        console.log("No user");
        process.exit();
    }
    
    const req = { user: { id: user._id } };
    const res = {
        status: (c) => ({ json: (d) => { console.log(c, JSON.stringify(d, null, 2)); process.exit(); } }),
        json: (d) => { console.log(200, JSON.stringify(d, null, 2)); process.exit(); }
    };
    
    await getCandidateDashboardData(req, res);
});

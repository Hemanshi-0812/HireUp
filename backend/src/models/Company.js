const mongoose = require('mongoose');

const companySchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    website: {
        type: String,
    },
    location: {
        type: String,
        required: true,
    },
    logo: {
        type: String,
    },
    logoCloudinaryId: {
        type: String,
    },
    recruiters: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
    }],
}, {
    timestamps: true,
});

const Company = mongoose.model('Company', companySchema);
module.exports = Company;
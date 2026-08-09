const Job = require('../models/Job');

// @desc    Search and filter jobs
// @route   GET /api/jobs
// @access  Public
const searchJobs = async (req, res) => {
    try {
        const {
            keyword,
            location,
            jobType,
            experienceLevel,
            skills,
            salaryMin,
            salaryMax,
            company,
            sortBy,
            page = 1,
            limit = 10
        } = req.query;

        // Only return open jobs whose application deadline hasn't passed (if set)
        let query = {
            status: 'open',
            $or: [
                { applicationDeadline: { $exists: false } },
                { applicationDeadline: null },
                { applicationDeadline: { $gte: new Date() } }
            ]
        };

        if (keyword) {
            query.$text = { $search: keyword };
        }

        if (location) {
            if (location.toLowerCase() === 'remote') {
                query['location.isRemote'] = true;
            } else {
                query['location.city'] = { $regex: location, $options: 'i' };
            }
        }

        if (jobType) {
            query.jobType = jobType;
        }

        if (experienceLevel) {
            query.experienceLevel = experienceLevel;
        }

        if (skills) {
            const skillsArray = skills.split(',').map(s => s.trim());
            // Match ANY of the skills for broader search, or use $all for strict
            query.skillsRequired = { $in: skillsArray };
        }

        if (salaryMin || salaryMax) {
            query['salaryRange.min'] = {};
            query['salaryRange.max'] = {};
            if (salaryMin) query['salaryRange.min'].$gte = Number(salaryMin);
            if (salaryMax) query['salaryRange.max'].$lte = Number(salaryMax);
            
            // Clean up empty objects if only one was provided
            if (!salaryMin) delete query['salaryRange.min'];
            if (!salaryMax) delete query['salaryRange.max'];
        }

        if (company) {
            query.postedBy = company;
        }

        // Sorting
        let sortObj = { createdAt: -1 }; // newest by default
        if (sortBy === 'salary-high-to-low') {
            sortObj = { 'salaryRange.max': -1, createdAt: -1 };
        } else if (sortBy === 'most-relevant' && keyword) {
            sortObj = { score: { $meta: 'textScore' } };
        }

        const skip = (page - 1) * limit;
        const total = await Job.countDocuments(query);
        
        let queryExec = Job.find(query);
        
        if (sortBy === 'most-relevant' && keyword) {
            queryExec = Job.find(query, { score: { $meta: 'textScore' } });
        }

        const jobs = await queryExec
            .populate('postedBy', 'name logo location industry')
            .sort(sortObj)
            .skip(skip)
            .limit(parseInt(limit));

        res.json({
            jobs,
            total,
            page: parseInt(page),
            pages: Math.ceil(total / limit)
        });
    } catch (error) {
        console.error('Error in searchJobs:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

module.exports = {
    searchJobs
};

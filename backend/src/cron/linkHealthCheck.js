const cron = require('node-cron');
const axios = require('axios');
const LinkHealthCheck = require('../models/LinkHealthCheck');
const AptitudeTopic = require('../models/AptitudeTopic');
const CodingTopic = require('../models/CodingTopic');

// Function to check link health
const checkLinks = async () => {
    console.log('Running Link Health Check Cron Job...');
    try {
        const aptitudeTopics = await AptitudeTopic.find();
        const codingTopics = await CodingTopic.find();
        
        const allLinks = [];
        
        for (const topic of aptitudeTopics) {
            allLinks.push({ refType: 'AptitudeTopic', refId: topic._id, url: topic.learnUrl });
            if (topic.practiceUrl) {
                allLinks.push({ refType: 'AptitudeTopic', refId: topic._id, url: topic.practiceUrl });
            }
        }
        
        for (const topic of codingTopics) {
            allLinks.push({ refType: 'CodingTopic', refId: topic._id, url: topic.leetcodeUrl });
        }
        
        // Execute health checks
        for (const link of allLinks) {
            try {
                // Wait briefly between requests to avoid rate limits
                await new Promise(res => setTimeout(res, 500));
                
                // Use GET or HEAD. LeetCode and GFG might block bots, so we add a generic user-agent
                const res = await axios.head(link.url, {
                    headers: {
                        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
                    },
                    timeout: 5000
                });
                
                await LinkHealthCheck.findOneAndUpdate(
                    { refId: link.refId, url: link.url },
                    { 
                        refType: link.refType,
                        lastCheckedAt: new Date(),
                        statusCode: res.status,
                        isHealthy: res.status >= 200 && res.status < 400
                    },
                    { upsert: true, new: true }
                );
            } catch (err) {
                const status = err.response ? err.response.status : 500;
                await LinkHealthCheck.findOneAndUpdate(
                    { refId: link.refId, url: link.url },
                    { 
                        refType: link.refType,
                        lastCheckedAt: new Date(),
                        statusCode: status,
                        isHealthy: false
                    },
                    { upsert: true, new: true }
                );
                console.log(`Link health failed for ${link.url} (Status: ${status})`);
            }
        }
        console.log('Link Health Check Complete.');
    } catch (err) {
        console.error('Error in link health check cron:', err);
    }
};

// Schedule to run every Sunday at 3 AM
const startCron = () => {
    cron.schedule('0 3 * * 0', checkLinks);
};

module.exports = {
    startCron,
    checkLinks
};

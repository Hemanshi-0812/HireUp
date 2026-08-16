const NodeCache = require('node-cache');
const cache = new NodeCache({ stdTTL: 300 }); // Cache for 5 minutes by default

const cacheMiddleware = (req, res, next) => {
    if (req.method !== 'GET') {
        return next();
    }
    
    const key = req.originalUrl;
    const cachedResponse = cache.get(key);
    
    if (cachedResponse) {
        return res.json(cachedResponse);
    }
    
    // Override res.json to store the response in cache before sending
    const originalJson = res.json;
    res.json = (body) => {
        cache.set(key, body);
        originalJson.call(res, body);
    };
    
    next();
};

module.exports = cacheMiddleware;

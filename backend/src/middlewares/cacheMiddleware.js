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
    
    const originalJson = res.json;
    res.json = (body) => {
        // Only cache successful responses — never cache error bodies
        if (res.statusCode >= 200 && res.statusCode < 300) {
            cache.set(key, body);
        }
        originalJson.call(res, body);
    };
    
    next();
};

module.exports = cacheMiddleware;
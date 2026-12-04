const rateLimit = require('express-rate-limit');

const limiter = rateLimit({
    windowMs: 1 * 60 * 1000,
    limit: 6,
    message:`Too many requests from this IP, please try again after a minute.`
});

module.exports = limiter;
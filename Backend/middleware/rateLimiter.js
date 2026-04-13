const { RateLimiterRedis } = require('rate-limiter-flexible');
const redisClient = require('../config/redisClient');

const rateLimiter = new RateLimiterRedis({
  storeClient: redisClient,
  keyPrefix: 'rateLimiter',
  points: 60, // Number of requests
  duration: 60, // Per 60 seconds (1 minute)
});

const rateLimiterMiddleware = (req, res, next) => {
  const key = req.ip;

  rateLimiter.consume(key)
    .then((rateLimiterRes) => {
      console.log(`IP: ${req.ip}, Remaining requests: ${rateLimiterRes.remainingPoints}`);
      next();
    })
    .catch(() => {
      res.status(429).json({
        message: "Too many requests. Please try again later."
      });
    });
};

module.exports = rateLimiterMiddleware;
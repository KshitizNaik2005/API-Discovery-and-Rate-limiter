const jwt = require('jsonwebtoken');
const RequestLog = require('../models/RequestLog');

const requestLogger = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (authHeader && authHeader.startsWith('Bearer ')) {
    const token = authHeader.split(' ')[1];
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.userId = decoded.userId;
    } catch (error) {
      // Ignore invalid token for logging; logs are only saved when user is authenticated.
    }
  }

  const logEntry = {
    userId: req.userId || undefined,
    ip: req.ip,
    method: req.method,
    url: req.originalUrl,
    status: null,
  };

  res.on('finish', async () => {
    logEntry.status = res.statusCode;

    if (!logEntry.userId) {
      return;
    }

    try {
      await RequestLog.create(logEntry);
      console.log(`Request log saved for user ${logEntry.userId}, IP: ${req.ip}`);
    } catch (error) {
      console.error('Unable to save request log:', error);
    }
  });

  next();
};

module.exports = requestLogger;
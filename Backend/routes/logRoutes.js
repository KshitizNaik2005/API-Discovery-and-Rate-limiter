const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const RequestLog = require('../models/RequestLog');

router.get('/', authMiddleware, async (req, res, next) => {
  try {
    const logs = await RequestLog.find({ userId: req.userId }).sort({ createdAt: -1 });
    res.json(logs);
  } catch (error) {
    next(error);
  }
});

module.exports = router;
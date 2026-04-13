const express = require('express');
const router = express.Router();
const discoveryController = require('../controllers/discoveryController');
const healthController = require('../controllers/healthController');
const proxyController = require('../controllers/proxyController');
const rateLimiter = require('../middleware/rateLimiter');
const requestLogger = require('../middleware/requestLogger');

router.post('/discover', discoveryController.discoverApi);
router.post('/proxy', rateLimiter, requestLogger, proxyController.proxyApiRequest);
router.get('/health', healthController.getHealth);

module.exports = router;
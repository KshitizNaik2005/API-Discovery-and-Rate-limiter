const { predictIntent } = require('../services/mlService');

async function discoverApi(req, res, next) {
  try {
    const { query } = req.body;
    const intent = await predictIntent(query);
    res.json({
      query: query,
      intent: intent,
      message: "Intent prediction successful"
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  discoverApi
};
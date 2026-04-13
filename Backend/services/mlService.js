const axios = require('axios');
const { ML_URL } = require('../config/config');

async function predictIntent(query) {
  try {
    const response = await axios.post(`${ML_URL}/predict-intent`, {
      text: query
    });
    return response.data.intent;
  } catch (error) {
    throw new Error('ML service unavailable');
  }
}

module.exports = {
  predictIntent
};
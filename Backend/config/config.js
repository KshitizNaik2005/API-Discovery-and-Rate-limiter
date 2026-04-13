require('dotenv').config();

const config = {
  PORT: process.env.PORT || 5000,
  ML_URL: process.env.ML_URL || 'http://127.0.0.1:5001',
  MONGO_URI: process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/api-discovery',
};

module.exports = config;
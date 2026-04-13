const axios = require('axios');

function buildFullUrl(baseUrl, endpoint, apiKey) {
  const normalizedBase = baseUrl.endsWith('/') ? baseUrl.slice(0, -1) : baseUrl;
  const normalizedEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  const fullUrl = `${normalizedBase}${normalizedEndpoint}`;

  if (!apiKey) {
    return fullUrl;
  }

  const url = new URL(fullUrl);
  const keyName = fullUrl.toLowerCase().includes('openweathermap') || fullUrl.toLowerCase().includes('openweather')
    ? 'appid'
    : 'apikey';

  url.searchParams.set(keyName, apiKey);
  return url.toString();
}

async function proxyApiRequest(req, res, next) {
  try {
    const { baseUrl, endpoint, method = 'GET', apiKey, headers, body } = req.body;

    if (!baseUrl || !endpoint) {
      return res.status(400).json({ error: 'baseUrl and endpoint are required' });
    }

    const url = buildFullUrl(baseUrl, endpoint, apiKey);
    const startTime = Date.now();

    const axiosConfig = {
      method: method.toLowerCase(),
      url,
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        ...(headers || {}),
      },
      timeout: 10000,
      validateStatus: () => true,
    };

    if (method.toUpperCase() !== 'GET' && body !== undefined) {
      axiosConfig.data = body;
    }

    const response = await axios(axiosConfig);
    const elapsed = Date.now() - startTime;

    console.log(`Proxy request to ${url} returned ${response.status} in ${elapsed}ms`);

    res.status(response.status).json({
      status: response.status,
      headers: response.headers,
      data: response.data,
    });
  } catch (error) {
    if (error.response) {
      return res.status(error.response.status).json({
        status: error.response.status,
        headers: error.response.headers,
        data: error.response.data,
      });
    }

    next(error);
  }
}

module.exports = {
  proxyApiRequest,
};
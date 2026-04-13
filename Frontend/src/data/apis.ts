// export interface Api {
//   id: number;
//   name: string;
//   description: string;
//   category: string;
//   pricing: 'Free' | 'Paid';
//   tags: string[];
//   baseUrl: string;
//   documentationUrl: string;
//   exampleEndpoint: string;
//   authRequired: boolean;
//   rateLimitInfo: string;
// }

// export const mockApis: Api[] = [

// /* ================= WEATHER ================= */

// {
//  id: 1,
//  name: "OpenWeather API",
//  description: "Real-time weather forecasts and historical climate data.",
//  category: "Weather",
//  pricing: "Free",
//  tags: ["weather", "forecast", "temperature"],
//  baseUrl: "https://api.openweathermap.org",
//  documentationUrl: "https://openweathermap.org/api",
//  exampleEndpoint: "/data/2.5/weather?q=London",
//  authRequired: true,
//  rateLimitInfo: "60 requests/min"
// },

// {
//  id: 2,
//  name: "WeatherAPI",
//  description: "Weather data including forecasts and air quality.",
//  category: "Weather",
//  pricing: "Free",
//  tags: ["weather", "forecast"],
//  baseUrl: "https://api.weatherapi.com",
//  documentationUrl: "https://www.weatherapi.com/docs/",
//  exampleEndpoint: "/v1/current.json",
//  authRequired: true,
//  rateLimitInfo: "1M requests/month"
// },

// {
//  id: 3,
//  name: "Open-Meteo",
//  description: "Free weather API with no API key required.",
//  category: "Weather",
//  pricing: "Free",
//  tags: ["weather"],
//  baseUrl: "https://api.open-meteo.com",
//  documentationUrl: "https://open-meteo.com/",
//  exampleEndpoint: "/v1/forecast",
//  authRequired: false,
//  rateLimitInfo: "Unlimited"
// },

// {
//  id: 4,
//  name: "Weatherbit API",
//  description: "Weather forecasts and historical weather data.",
//  category: "Weather",
//  pricing: "Free",
//  tags: ["weather"],
//  baseUrl: "https://api.weatherbit.io",
//  documentationUrl: "https://www.weatherbit.io/api",
//  exampleEndpoint: "/v2.0/current",
//  authRequired: true,
//  rateLimitInfo: "500 requests/day"
// },

// /* ================= FINANCE ================= */

// {
//  id: 5,
//  name: "Stripe API",
//  description: "Online payment processing platform.",
//  category: "Finance",
//  pricing: "Paid",
//  tags: ["payment"],
//  baseUrl: "https://api.stripe.com",
//  documentationUrl: "https://stripe.com/docs/api",
//  exampleEndpoint: "/v1/charges",
//  authRequired: true,
//  rateLimitInfo: "100 requests/sec"
// },

// {
//  id: 6,
//  name: "PayPal API",
//  description: "Payment and transaction services.",
//  category: "Finance",
//  pricing: "Paid",
//  tags: ["payment"],
//  baseUrl: "https://api.paypal.com",
//  documentationUrl: "https://developer.paypal.com/docs/api/",
//  exampleEndpoint: "/v1/payments/payment",
//  authRequired: true,
//  rateLimitInfo: "Depends on plan"
// },

// {
//  id: 7,
//  name: "CoinGecko API",
//  description: "Cryptocurrency market data.",
//  category: "Finance",
//  pricing: "Free",
//  tags: ["crypto"],
//  baseUrl: "https://api.coingecko.com",
//  documentationUrl: "https://www.coingecko.com/en/api/documentation",
//  exampleEndpoint: "/api/v3/coins/markets",
//  authRequired: false,
//  rateLimitInfo: "50 requests/min"
// },

// {
//  id: 8,
//  name: "Alpha Vantage",
//  description: "Stock and forex market data.",
//  category: "Finance",
//  pricing: "Free",
//  tags: ["stocks"],
//  baseUrl: "https://www.alphavantage.co",
//  documentationUrl: "https://www.alphavantage.co/documentation/",
//  exampleEndpoint: "/query",
//  authRequired: true,
//  rateLimitInfo: "5 requests/min"
// },

// /* ================= MAPS ================= */

// {
//  id: 9,
//  name: "Google Maps API",
//  category: "Maps",
//  pricing: "Paid",
//  description: "Maps, geolocation, and routing services.",
//  tags: ["maps"],
//  baseUrl: "https://maps.googleapis.com",
//  documentationUrl: "https://developers.google.com/maps",
//  exampleEndpoint: "/maps/api/geocode/json",
//  authRequired: true,
//  rateLimitInfo: "Depends on plan"
// },

// {
//  id: 10,
//  name: "Mapbox API",
//  category: "Maps",
//  pricing: "Free",
//  description: "Custom maps and geolocation services.",
//  tags: ["maps"],
//  baseUrl: "https://api.mapbox.com",
//  documentationUrl: "https://docs.mapbox.com/api/",
//  exampleEndpoint: "/geocoding/v5/mapbox.places",
//  authRequired: true,
//  rateLimitInfo: "100k requests/month"
// },

// {
//  id: 11,
//  name: "OpenStreetMap",
//  description: "Free map data and geolocation services.",
//  category: "Maps",
//  pricing: "Free",
//  tags: ["maps"],
//  baseUrl: "https://nominatim.openstreetmap.org",
//  documentationUrl: "https://nominatim.org/",
//  exampleEndpoint: "/search",
//  authRequired: false,
//  rateLimitInfo: "1 request/sec"
// },

// /* ================= AUTH ================= */

// {
//  id: 12,
//  name: "Auth0 API",
//  description: "Authentication and identity platform.",
//  category: "Authentication",
//  pricing: "Free",
//  tags: ["auth"],
//  baseUrl: "https://auth0.com",
//  documentationUrl: "https://auth0.com/docs/api",
//  exampleEndpoint: "/oauth/token",
//  authRequired: true,
//  rateLimitInfo: "Varies"
// },

// {
//  id: 13,
//  name: "Firebase Auth",
//  description: "Authentication service by Firebase.",
//  category: "Authentication",
//  pricing: "Free",
//  tags: ["auth"],
//  baseUrl: "https://firebase.googleapis.com",
//  documentationUrl: "https://firebase.google.com/docs/auth",
//  exampleEndpoint: "/identitytoolkit",
//  authRequired: true,
//  rateLimitInfo: "Varies"
// },

// /* ================= AI ================= */

// {
//  id: 14,
//  name: "OpenAI API",
//  description: "AI-powered text generation and NLP.",
//  category: "AI",
//  pricing: "Paid",
//  tags: ["ai"],
//  baseUrl: "https://api.openai.com",
//  documentationUrl: "https://platform.openai.com/docs",
//  exampleEndpoint: "/v1/chat/completions",
//  authRequired: true,
//  rateLimitInfo: "Depends on plan"
// },

// {
//  id: 15,
//  name: "HuggingFace API",
//  description: "Machine learning models and NLP services.",
//  category: "AI",
//  pricing: "Free",
//  tags: ["ml"],
//  baseUrl: "https://api-inference.huggingface.co",
//  documentationUrl: "https://huggingface.co/docs",
//  exampleEndpoint: "/models",
//  authRequired: true,
//  rateLimitInfo: "Depends on plan"
// },

// /* ================= DATABASE ================= */

// {
//  id: 16,
//  name: "MongoDB Atlas API",
//  description: "Cloud database management.",
//  category: "Database",
//  pricing: "Free",
//  tags: ["database"],
//  baseUrl: "https://cloud.mongodb.com",
//  documentationUrl: "https://www.mongodb.com/docs/atlas/api/",
//  exampleEndpoint: "/api/atlas/v1.0",
//  authRequired: true,
//  rateLimitInfo: "Depends"
// },

// {
//  id: 17,
//  name: "Supabase API",
//  description: "Backend-as-a-service platform.",
//  category: "Database",
//  pricing: "Free",
//  tags: ["database"],
//  baseUrl: "https://supabase.com",
//  documentationUrl: "https://supabase.com/docs/reference/api",
//  exampleEndpoint: "/rest/v1",
//  authRequired: true,
//  rateLimitInfo: "Depends"
// },

// /* ================= COMMUNICATION ================= */

// {
//  id: 18,
//  name: "Twilio API",
//  description: "Messaging and voice services.",
//  category: "Communication",
//  pricing: "Paid",
//  tags: ["sms"],
//  baseUrl: "https://api.twilio.com",
//  documentationUrl: "https://www.twilio.com/docs/api",
//  exampleEndpoint: "/2010-04-01/Accounts",
//  authRequired: true,
//  rateLimitInfo: "Varies"
// },

// {
//  id: 19,
//  name: "SendGrid API",
//  description: "Email delivery platform.",
//  category: "Communication",
//  pricing: "Free",
//  tags: ["email"],
//  baseUrl: "https://api.sendgrid.com",
//  documentationUrl: "https://docs.sendgrid.com",
//  exampleEndpoint: "/v3/mail/send",
//  authRequired: true,
//  rateLimitInfo: "Varies"
// },

// /* ================= EXTRA APIs ================= */

// {
//  id: 20,
//  name: "GitHub API",
//  description: "Access GitHub repositories and users.",
//  category: "Development",
//  pricing: "Free",
//  tags: ["github"],
//  baseUrl: "https://api.github.com",
//  documentationUrl: "https://docs.github.com/en/rest",
//  exampleEndpoint: "/users",
//  authRequired: true,
//  rateLimitInfo: "5000 requests/hour"
// },

// {
//  id: 21,
//  name: "REST Countries",
//  description: "Country information API.",
//  category: "Data",
//  pricing: "Free",
//  tags: ["countries"],
//  baseUrl: "https://restcountries.com",
//  documentationUrl: "https://restcountries.com/",
//  exampleEndpoint: "/v3.1/all",
//  authRequired: false,
//  rateLimitInfo: "Unlimited"
// },

// {
//  id: 22,
//  name: "NASA API",
//  description: "NASA space data and images.",
//  category: "Science",
//  pricing: "Free",
//  tags: ["space"],
//  baseUrl: "https://api.nasa.gov",
//  documentationUrl: "https://api.nasa.gov/",
//  exampleEndpoint: "/planetary/apod",
//  authRequired: true,
//  rateLimitInfo: "1000 requests/hour"
// },

// {
//  id: 23,
//  name: "NewsAPI",
//  description: "Latest news headlines API.",
//  category: "News",
//  pricing: "Free",
//  tags: ["news"],
//  baseUrl: "https://newsapi.org",
//  documentationUrl: "https://newsapi.org/docs",
//  exampleEndpoint: "/v2/top-headlines",
//  authRequired: true,
//  rateLimitInfo: "500 requests/day"
// },

// {
//  id: 24,
//  name: "Spotify API",
//  description: "Music data API.",
//  category: "Entertainment",
//  pricing: "Free",
//  tags: ["music"],
//  baseUrl: "https://api.spotify.com",
//  documentationUrl: "https://developer.spotify.com/documentation/web-api",
//  exampleEndpoint: "/v1/search",
//  authRequired: true,
//  rateLimitInfo: "Depends"
// },

// {
//  id: 25,
//  name: "OMDB API",
//  description: "Movie database API.",
//  category: "Entertainment",
//  pricing: "Free",
//  tags: ["movies"],
//  baseUrl: "https://www.omdbapi.com",
//  documentationUrl: "https://www.omdbapi.com/",
//  exampleEndpoint: "/?t=Batman",
//  authRequired: true,
//  rateLimitInfo: "1000/day"
// },

// {
//  id: 26,
//  name: "IP Geolocation API",
//  description: "Get IP location data.",
//  category: "Utility",
//  pricing: "Free",
//  tags: ["ip"],
//  baseUrl: "https://ipapi.co",
//  documentationUrl: "https://ipapi.co/api/",
//  exampleEndpoint: "/json",
//  authRequired: false,
//  rateLimitInfo: "1000/day"
// },

// {
//  id: 27,
//  name: "QR Code API",
//  description: "Generate QR codes.",
//  category: "Utility",
//  pricing: "Free",
//  tags: ["qr"],
//  baseUrl: "https://api.qrserver.com",
//  documentationUrl: "https://goqr.me/api/",
//  exampleEndpoint: "/v1/create-qr-code/",
//  authRequired: false,
//  rateLimitInfo: "Unlimited"
// },

// {
//  id: 28,
//  name: "Open Library API",
//  description: "Book database API.",
//  category: "Data",
//  pricing: "Free",
//  tags: ["books"],
//  baseUrl: "https://openlibrary.org",
//  documentationUrl: "https://openlibrary.org/developers/api",
//  exampleEndpoint: "/search.json",
//  authRequired: false,
//  rateLimitInfo: "Unlimited"
// },

// {
//  id: 29,
//  name: "Reddit API",
//  description: "Access Reddit content.",
//  category: "Social",
//  pricing: "Free",
//  tags: ["reddit"],
//  baseUrl: "https://www.reddit.com",
//  documentationUrl: "https://www.reddit.com/dev/api",
//  exampleEndpoint: "/r/all.json",
//  authRequired: false,
//  rateLimitInfo: "Varies"
// },

// {
//  id: 30,
//  name: "YouTube API",
//  description: "YouTube video data.",
//  category: "Media",
//  pricing: "Free",
//  tags: ["youtube"],
//  baseUrl: "https://www.googleapis.com/youtube",
//  documentationUrl: "https://developers.google.com/youtube",
//  exampleEndpoint: "/v3/search",
//  authRequired: true,
//  rateLimitInfo: "Depends"
// },

// {
//  id: 31,
//  name: "Telegram Bot API",
//  description: "Build Telegram bots.",
//  category: "Communication",
//  pricing: "Free",
//  tags: ["telegram"],
//  baseUrl: "https://api.telegram.org",
//  documentationUrl: "https://core.telegram.org/bots/api",
//  exampleEndpoint: "/bot/sendMessage",
//  authRequired: true,
//  rateLimitInfo: "30 messages/sec"
// },

// {
//  id: 32,
//  name: "Slack API",
//  description: "Slack messaging API.",
//  category: "Communication",
//  pricing: "Free",
//  tags: ["slack"],
//  baseUrl: "https://slack.com/api",
//  documentationUrl: "https://api.slack.com/",
//  exampleEndpoint: "/chat.postMessage",
//  authRequired: true,
//  rateLimitInfo: "Varies"
// },

// {
//  id: 33,
//  name: "Dropbox API",
//  description: "File storage API.",
//  category: "Storage",
//  pricing: "Free",
//  tags: ["files"],
//  baseUrl: "https://api.dropboxapi.com",
//  documentationUrl: "https://www.dropbox.com/developers/documentation/http/documentation",
//  exampleEndpoint: "/2/files/list_folder",
//  authRequired: true,
//  rateLimitInfo: "Varies"
// },

// {
//  id: 34,
//  name: "Imgur API",
//  description: "Image hosting API.",
//  category: "Media",
//  pricing: "Free",
//  tags: ["images"],
//  baseUrl: "https://api.imgur.com",
//  documentationUrl: "https://apidocs.imgur.com/",
//  exampleEndpoint: "/3/gallery",
//  authRequired: true,
//  rateLimitInfo: "12500/day"
// },

// {
//  id: 35,
//  name: "Firebase Firestore",
//  description: "Cloud NoSQL database.",
//  category: "Database",
//  pricing: "Free",
//  tags: ["database"],
//  baseUrl: "https://firestore.googleapis.com",
//  documentationUrl: "https://firebase.google.com/docs/firestore",
//  exampleEndpoint: "/v1/projects",
//  authRequired: true,
//  rateLimitInfo: "Varies"
// },

// {
//  id: 36,
//  name: "RapidAPI",
//  description: "Marketplace for APIs.",
//  category: "Marketplace",
//  pricing: "Free",
//  tags: ["apis"],
//  baseUrl: "https://rapidapi.com",
//  documentationUrl: "https://docs.rapidapi.com/",
//  exampleEndpoint: "/",
//  authRequired: true,
//  rateLimitInfo: "Varies"
// },

// {
//  id: 37,
//  name: "Fixer API",
//  description: "Currency exchange rates.",
//  category: "Finance",
//  pricing: "Free",
//  tags: ["currency"],
//  baseUrl: "https://api.fixer.io",
//  documentationUrl: "https://fixer.io/documentation",
//  exampleEndpoint: "/latest",
//  authRequired: true,
//  rateLimitInfo: "1000/day"
// },

// {
//  id: 38,
//  name: "Giphy API",
//  description: "GIF search API.",
//  category: "Media",
//  pricing: "Free",
//  tags: ["gif"],
//  baseUrl: "https://api.giphy.com",
//  documentationUrl: "https://developers.giphy.com/docs/api",
//  exampleEndpoint: "/v1/gifs/search",
//  authRequired: true,
//  rateLimitInfo: "1000/day"
// },

// {
//  id: 39,
//  name: "Open Trivia API",
//  description: "Trivia questions API.",
//  category: "Entertainment",
//  pricing: "Free",
//  tags: ["quiz"],
//  baseUrl: "https://opentdb.com",
//  documentationUrl: "https://opentdb.com/api_config.php",
//  exampleEndpoint: "/api.php",
//  authRequired: false,
//  rateLimitInfo: "Unlimited"
// },

// {
//  id: 40,
//  name: "JSON Placeholder",
//  description: "Fake REST API for testing.",
//  category: "Development",
//  pricing: "Free",
//  tags: ["test"],
//  baseUrl: "https://jsonplaceholder.typicode.com",
//  documentationUrl: "https://jsonplaceholder.typicode.com/",
//  exampleEndpoint: "/posts",
//  authRequired: false,
//  rateLimitInfo: "Unlimited"
// }

// ];

export interface Api {
  id: number;
  name: string;
  description: string;
  category: string;
  pricing: 'Free' | 'Paid';
  tags: string[];

  baseUrl: string;
  documentationUrl: string;

  apiKeyUrl?: string;     // NEW
  usageGuide?: string;    // NEW

  exampleEndpoint: string;
  authRequired: boolean;
  rateLimitInfo: string;
}

export const mockApis: Api[] = [

/* ================= WEATHER ================= */

{
 id: 1,
 name: "OpenWeather API",
 description: "Real-time global weather data including forecasts and climate information.",
 category: "Weather",
 pricing: "Free",
 tags: ["weather", "forecast"],
 baseUrl: "https://api.openweathermap.org",
 documentationUrl: "https://openweathermap.org/api",
 apiKeyUrl: "https://home.openweathermap.org/api_keys",
 usageGuide:
 "Create a free OpenWeather account, generate an API key, and use it as 'appid' in requests.",
 exampleEndpoint: "/data/2.5/weather?q=London",
 authRequired: true,
 rateLimitInfo: "60 requests/min"
},

{
 id: 2,
 name: "WeatherAPI",
 description: "Weather forecasts including air quality and astronomy data.",
 category: "Weather",
 pricing: "Free",
 tags: ["weather"],
 baseUrl: "https://api.weatherapi.com",
 documentationUrl: "https://www.weatherapi.com/docs/",
 apiKeyUrl: "https://www.weatherapi.com/signup.aspx",
 usageGuide:
 "Sign up and generate your API key from dashboard and include 'key' parameter.",
 exampleEndpoint: "/v1/current.json",
 authRequired: true,
 rateLimitInfo: "1M requests/month"
},

{
 id: 3,
 name: "Open-Meteo",
 description: "Free weather API with no API key required.",
 category: "Weather",
 pricing: "Free",
 tags: ["weather"],
 baseUrl: "https://api.open-meteo.com",
 documentationUrl: "https://open-meteo.com/",
 usageGuide:
 "No authentication required. Send requests directly to endpoint.",
 exampleEndpoint: "/v1/forecast",
 authRequired: false,
 rateLimitInfo: "Unlimited"
},

{
 id: 4,
 name: "Weatherbit API",
 description: "High-quality weather forecasts and historical weather data.",
 category: "Weather",
 pricing: "Free",
 tags: ["weather"],
 baseUrl: "https://api.weatherbit.io",
 documentationUrl: "https://www.weatherbit.io/api",
 apiKeyUrl: "https://www.weatherbit.io/account/create",
 usageGuide:
 "Create Weatherbit account and use API key in requests as 'key'.",
 exampleEndpoint: "/v2.0/current",
 authRequired: true,
 rateLimitInfo: "500 requests/day"
},

/* ================= FINANCE ================= */

{
 id: 5,
 name: "Stripe API",
 description: "Secure online payment processing platform.",
 category: "Finance",
 pricing: "Paid",
 tags: ["payment"],
 baseUrl: "https://api.stripe.com",
 documentationUrl: "https://stripe.com/docs/api",
 apiKeyUrl: "https://dashboard.stripe.com/register",
 usageGuide:
 "Create Stripe account and copy API key from dashboard. Use Authorization header.",
 exampleEndpoint: "/v1/charges",
 authRequired: true,
 rateLimitInfo: "100 requests/sec"
},

{
 id: 6,
 name: "PayPal API",
 description: "Payment and transaction management platform.",
 category: "Finance",
 pricing: "Paid",
 tags: ["payment"],
 baseUrl: "https://api.paypal.com",
 documentationUrl: "https://developer.paypal.com/docs/api/",
 apiKeyUrl: "https://developer.paypal.com/",
 usageGuide:
 "Register PayPal developer account and create client credentials.",
 exampleEndpoint: "/v1/payments/payment",
 authRequired: true,
 rateLimitInfo: "Depends on plan"
},

{
 id: 7,
 name: "CoinGecko API",
 description: "Cryptocurrency market prices and trading data.",
 category: "Finance",
 pricing: "Free",
 tags: ["crypto"],
 baseUrl: "https://api.coingecko.com",
 documentationUrl: "https://www.coingecko.com/en/api/documentation",
 usageGuide:
 "No API key required. Send requests directly.",
 exampleEndpoint: "/api/v3/coins/markets",
 authRequired: false,
 rateLimitInfo: "50 requests/min"
},

{
 id: 8,
 name: "Alpha Vantage",
 description: "Stock prices and foreign exchange data.",
 category: "Finance",
 pricing: "Free",
 tags: ["stocks"],
 baseUrl: "https://www.alphavantage.co",
 documentationUrl: "https://www.alphavantage.co/documentation/",
 apiKeyUrl: "https://www.alphavantage.co/support/#api-key",
 usageGuide:
 "Sign up and include 'apikey' parameter in requests.",
 exampleEndpoint: "/query",
 authRequired: true,
 rateLimitInfo: "5 requests/min"
},

/* ================= MAPS ================= */

{
 id: 9,
 name: "Google Maps API",
 description: "Location services including maps and geocoding.",
 category: "Maps",
 pricing: "Paid",
 tags: ["maps"],
 baseUrl: "https://maps.googleapis.com",
 documentationUrl: "https://developers.google.com/maps",
 apiKeyUrl: "https://console.cloud.google.com/",
 usageGuide:
 "Create project in Google Cloud and enable Maps API.",
 exampleEndpoint: "/maps/api/geocode/json",
 authRequired: true,
 rateLimitInfo: "Depends on plan"
},

{
 id: 10,
 name: "Mapbox API",
 description: "Custom maps and geolocation services.",
 category: "Maps",
 pricing: "Free",
 tags: ["maps"],
 baseUrl: "https://api.mapbox.com",
 documentationUrl: "https://docs.mapbox.com/api/",
 apiKeyUrl: "https://account.mapbox.com/auth/signup/",
 usageGuide:
 "Create Mapbox account and use API token.",
 exampleEndpoint: "/geocoding/v5/mapbox.places",
 authRequired: true,
 rateLimitInfo: "100k requests/month"
},

{
 id: 11,
 name: "OpenStreetMap",
 description: "Free map data and geolocation services.",
 category: "Maps",
 pricing: "Free",
 tags: ["maps"],
 baseUrl: "https://nominatim.openstreetmap.org",
 documentationUrl: "https://nominatim.org/",
 usageGuide:
 "No API key required. Respect usage policy.",
 exampleEndpoint: "/search",
 authRequired: false,
 rateLimitInfo: "1 request/sec"
},

/* ================= AUTH ================= */

{
 id: 12,
 name: "Auth0 API",
 description: "Authentication and identity management platform.",
 category: "Authentication",
 pricing: "Free",
 tags: ["auth"],
 baseUrl: "https://auth0.com",
 documentationUrl: "https://auth0.com/docs/api",
 apiKeyUrl: "https://auth0.com/signup",
 usageGuide:
 "Create Auth0 tenant and generate access tokens.",
 exampleEndpoint: "/oauth/token",
 authRequired: true,
 rateLimitInfo: "Varies"
},

{
 id: 13,
 name: "Firebase Auth",
 description: "Authentication service by Firebase.",
 category: "Authentication",
 pricing: "Free",
 tags: ["auth"],
 baseUrl: "https://firebase.googleapis.com",
 documentationUrl: "https://firebase.google.com/docs/auth",
 apiKeyUrl: "https://console.firebase.google.com/",
 usageGuide:
 "Create Firebase project and enable authentication.",
 exampleEndpoint: "/identitytoolkit",
 authRequired: true,
 rateLimitInfo: "Varies"
},

/* ================= AI ================= */

{
 id: 14,
 name: "OpenAI API",
 description: "Advanced AI models for chat, text, and code generation.",
 category: "AI",
 pricing: "Paid",
 tags: ["ai"],
 baseUrl: "https://api.openai.com",
 documentationUrl: "https://platform.openai.com/docs",
 apiKeyUrl: "https://platform.openai.com/signup",
 usageGuide:
 "Create OpenAI account and generate API key.",
 exampleEndpoint: "/v1/chat/completions",
 authRequired: true,
 rateLimitInfo: "Depends on plan"
},

{
 id: 15,
 name: "HuggingFace API",
 description: "Access machine learning models and NLP services.",
 category: "AI",
 pricing: "Free",
 tags: ["ml"],
 baseUrl: "https://api-inference.huggingface.co",
 documentationUrl: "https://huggingface.co/docs",
 apiKeyUrl: "https://huggingface.co/join",
 usageGuide:
 "Create HuggingFace account and generate token.",
 exampleEndpoint: "/models",
 authRequired: true,
 rateLimitInfo: "Depends on plan"
},

/* ================= DATABASE ================= */

{
 id: 16,
 name: "MongoDB Atlas API",
 description: "Cloud-based database management service.",
 category: "Database",
 pricing: "Free",
 tags: ["database"],
 baseUrl: "https://cloud.mongodb.com",
 documentationUrl: "https://www.mongodb.com/docs/atlas/api/",
 apiKeyUrl: "https://www.mongodb.com/cloud/atlas/register",
 usageGuide:
 "Create Atlas cluster and generate API keys.",
 exampleEndpoint: "/api/atlas/v1.0",
 authRequired: true,
 rateLimitInfo: "Depends"
},

{
 id: 17,
 name: "Supabase API",
 description: "Open-source backend platform.",
 category: "Database",
 pricing: "Free",
 tags: ["database"],
 baseUrl: "https://supabase.com",
 documentationUrl: "https://supabase.com/docs/reference/api",
 apiKeyUrl: "https://supabase.com/dashboard/sign-up",
 usageGuide:
 "Create Supabase project and use API key.",
 exampleEndpoint: "/rest/v1",
 authRequired: true,
 rateLimitInfo: "Depends"
},

/* ================= COMMUNICATION ================= */

{
 id: 18,
 name: "Twilio API",
 description: "Messaging and voice communication services including SMS and calls.",
 category: "Communication",
 pricing: "Paid",
 tags: ["sms"],
 baseUrl: "https://api.twilio.com",
 documentationUrl: "https://www.twilio.com/docs/api",
 apiKeyUrl: "https://www.twilio.com/try-twilio",
 usageGuide:
 "Create Twilio account and get Account SID and Auth Token from dashboard.",
 exampleEndpoint: "/2010-04-01/Accounts",
 authRequired: true,
 rateLimitInfo: "Varies"
},

{
 id: 19,
 name: "SendGrid API",
 description: "Cloud-based email sending and marketing platform.",
 category: "Communication",
 pricing: "Free",
 tags: ["email"],
 baseUrl: "https://api.sendgrid.com",
 documentationUrl: "https://docs.sendgrid.com",
 apiKeyUrl: "https://signup.sendgrid.com/",
 usageGuide:
 "Create SendGrid account and generate API key from dashboard.",
 exampleEndpoint: "/v3/mail/send",
 authRequired: true,
 rateLimitInfo: "Varies"
},

/* ================= EXTRA APIs ================= */

{
 id: 20,
 name: "GitHub API",
 description: "Access repositories, commits, users, and issues from GitHub.",
 category: "Development",
 pricing: "Free",
 tags: ["github"],
 baseUrl: "https://api.github.com",
 documentationUrl: "https://docs.github.com/en/rest",
 apiKeyUrl: "https://github.com/settings/tokens",
 usageGuide:
 "Generate personal access token and use in Authorization header.",
 exampleEndpoint: "/users",
 authRequired: true,
 rateLimitInfo: "5000 requests/hour"
},

{
 id: 21,
 name: "REST Countries",
 description: "Provides country details including name, currency, and population.",
 category: "Data",
 pricing: "Free",
 tags: ["countries"],
 baseUrl: "https://restcountries.com",
 documentationUrl: "https://restcountries.com/",
 usageGuide:
 "No API key required. Send requests directly.",
 exampleEndpoint: "/v3.1/all",
 authRequired: false,
 rateLimitInfo: "Unlimited"
},

{
 id: 22,
 name: "NASA API",
 description: "Space-related data such as astronomy pictures and planetary data.",
 category: "Science",
 pricing: "Free",
 tags: ["space"],
 baseUrl: "https://api.nasa.gov",
 documentationUrl: "https://api.nasa.gov/",
 apiKeyUrl: "https://api.nasa.gov/#signUp",
 usageGuide:
 "Sign up to generate NASA API key and include 'api_key' parameter.",
 exampleEndpoint: "/planetary/apod",
 authRequired: true,
 rateLimitInfo: "1000 requests/hour"
},

{
 id: 23,
 name: "NewsAPI",
 description: "Access news headlines and articles from worldwide sources.",
 category: "News",
 pricing: "Free",
 tags: ["news"],
 baseUrl: "https://newsapi.org",
 documentationUrl: "https://newsapi.org/docs",
 apiKeyUrl: "https://newsapi.org/register",
 usageGuide:
 "Create NewsAPI account and include API key in requests.",
 exampleEndpoint: "/v2/top-headlines",
 authRequired: true,
 rateLimitInfo: "500 requests/day"
},

{
 id: 24,
 name: "Spotify API",
 description: "Music metadata, playlists, and artist information.",
 category: "Entertainment",
 pricing: "Free",
 tags: ["music"],
 baseUrl: "https://api.spotify.com",
 documentationUrl: "https://developer.spotify.com/documentation/web-api",
 apiKeyUrl: "https://developer.spotify.com/dashboard/login",
 usageGuide:
 "Create Spotify developer account and generate client credentials.",
 exampleEndpoint: "/v1/search",
 authRequired: true,
 rateLimitInfo: "Depends"
},

{
 id: 25,
 name: "OMDB API",
 description: "Movie information including ratings and metadata.",
 category: "Entertainment",
 pricing: "Free",
 tags: ["movies"],
 baseUrl: "https://www.omdbapi.com",
 documentationUrl: "https://www.omdbapi.com/",
 apiKeyUrl: "https://www.omdbapi.com/apikey.aspx",
 usageGuide:
 "Request free API key and use 'apikey' parameter.",
 exampleEndpoint: "/?t=Batman",
 authRequired: true,
 rateLimitInfo: "1000/day"
},

{
 id: 26,
 name: "IP Geolocation API",
 description: "Retrieve location details from IP addresses.",
 category: "Utility",
 pricing: "Free",
 tags: ["ip"],
 baseUrl: "https://ipapi.co",
 documentationUrl: "https://ipapi.co/api/",
 usageGuide:
 "No API key required for basic usage.",
 exampleEndpoint: "/json",
 authRequired: false,
 rateLimitInfo: "1000/day"
},

{
 id: 27,
 name: "QR Code API",
 description: "Generate QR codes dynamically.",
 category: "Utility",
 pricing: "Free",
 tags: ["qr"],
 baseUrl: "https://api.qrserver.com",
 documentationUrl: "https://goqr.me/api/",
 usageGuide:
 "No authentication required.",
 exampleEndpoint: "/v1/create-qr-code/",
 authRequired: false,
 rateLimitInfo: "Unlimited"
},

{
 id: 28,
 name: "Open Library API",
 description: "Access book information and metadata.",
 category: "Data",
 pricing: "Free",
 tags: ["books"],
 baseUrl: "https://openlibrary.org",
 documentationUrl: "https://openlibrary.org/developers/api",
 usageGuide:
 "No API key required.",
 exampleEndpoint: "/search.json",
 authRequired: false,
 rateLimitInfo: "Unlimited"
},

{
 id: 29,
 name: "Reddit API",
 description: "Retrieve Reddit posts and comments.",
 category: "Social",
 pricing: "Free",
 tags: ["reddit"],
 baseUrl: "https://www.reddit.com",
 documentationUrl: "https://www.reddit.com/dev/api",
 apiKeyUrl: "https://www.reddit.com/prefs/apps",
 usageGuide:
 "Create Reddit app to obtain client credentials.",
 exampleEndpoint: "/r/all.json",
 authRequired: false,
 rateLimitInfo: "Varies"
},

{
 id: 30,
 name: "YouTube API",
 description: "Search videos and retrieve YouTube channel data.",
 category: "Media",
 pricing: "Free",
 tags: ["youtube"],
 baseUrl: "https://www.googleapis.com/youtube",
 documentationUrl: "https://developers.google.com/youtube",
 apiKeyUrl: "https://console.cloud.google.com/",
 usageGuide:
 "Enable YouTube Data API in Google Cloud Console.",
 exampleEndpoint: "/v3/search",
 authRequired: true,
 rateLimitInfo: "Depends"
},

{
 id: 31,
 name: "Telegram Bot API",
 description: "Build bots that send messages and manage chats.",
 category: "Communication",
 pricing: "Free",
 tags: ["telegram"],
 baseUrl: "https://api.telegram.org",
 documentationUrl: "https://core.telegram.org/bots/api",
 apiKeyUrl: "https://t.me/BotFather",
 usageGuide:
 "Create Telegram bot using BotFather to generate token.",
 exampleEndpoint: "/bot/sendMessage",
 authRequired: true,
 rateLimitInfo: "30 messages/sec"
},

{
 id: 32,
 name: "Slack API",
 description: "Send messages and manage Slack workspace data.",
 category: "Communication",
 pricing: "Free",
 tags: ["slack"],
 baseUrl: "https://slack.com/api",
 documentationUrl: "https://api.slack.com/",
 apiKeyUrl: "https://api.slack.com/apps",
 usageGuide:
 "Create Slack app and generate OAuth token.",
 exampleEndpoint: "/chat.postMessage",
 authRequired: true,
 rateLimitInfo: "Varies"
},

{
 id: 33,
 name: "Dropbox API",
 description: "Upload and manage files in cloud storage.",
 category: "Storage",
 pricing: "Free",
 tags: ["files"],
 baseUrl: "https://api.dropboxapi.com",
 documentationUrl: "https://www.dropbox.com/developers/documentation/http/documentation",
 apiKeyUrl: "https://www.dropbox.com/developers/apps",
 usageGuide:
 "Create Dropbox app and generate access token.",
 exampleEndpoint: "/2/files/list_folder",
 authRequired: true,
 rateLimitInfo: "Varies"
},

{
 id: 34,
 name: "Imgur API",
 description: "Upload and retrieve image content.",
 category: "Media",
 pricing: "Free",
 tags: ["images"],
 baseUrl: "https://api.imgur.com",
 documentationUrl: "https://apidocs.imgur.com/",
 apiKeyUrl: "https://api.imgur.com/oauth2/addclient",
 usageGuide:
 "Register application and generate client ID.",
 exampleEndpoint: "/3/gallery",
 authRequired: true,
 rateLimitInfo: "12500/day"
},

{
 id: 35,
 name: "Firebase Firestore",
 description: "Cloud NoSQL database for web and mobile apps.",
 category: "Database",
 pricing: "Free",
 tags: ["database"],
 baseUrl: "https://firestore.googleapis.com",
 documentationUrl: "https://firebase.google.com/docs/firestore",
 apiKeyUrl: "https://console.firebase.google.com/",
 usageGuide:
 "Create Firebase project and enable Firestore.",
 exampleEndpoint: "/v1/projects",
 authRequired: true,
 rateLimitInfo: "Varies"
},

{
 id: 36,
 name: "RapidAPI",
 description: "Marketplace providing thousands of APIs.",
 category: "Marketplace",
 pricing: "Free",
 tags: ["apis"],
 baseUrl: "https://rapidapi.com",
 documentationUrl: "https://docs.rapidapi.com/",
 apiKeyUrl: "https://rapidapi.com/auth/sign-up",
 usageGuide:
 "Create RapidAPI account and subscribe to APIs.",
 exampleEndpoint: "/",
 authRequired: true,
 rateLimitInfo: "Varies"
},

{
 id: 37,
 name: "Fixer API",
 description: "Foreign exchange rates for currencies.",
 category: "Finance",
 pricing: "Free",
 tags: ["currency"],
 baseUrl: "https://api.fixer.io",
 documentationUrl: "https://fixer.io/documentation",
 apiKeyUrl: "https://fixer.io/signup/free",
 usageGuide:
 "Sign up and use 'access_key' parameter.",
 exampleEndpoint: "/latest",
 authRequired: true,
 rateLimitInfo: "1000/day"
},

{
 id: 38,
 name: "Giphy API",
 description: "Search and retrieve GIF images.",
 category: "Media",
 pricing: "Free",
 tags: ["gif"],
 baseUrl: "https://api.giphy.com",
 documentationUrl: "https://developers.giphy.com/docs/api",
 apiKeyUrl: "https://developers.giphy.com/dashboard/",
 usageGuide:
 "Create Giphy account and generate API key.",
 exampleEndpoint: "/v1/gifs/search",
 authRequired: true,
 rateLimitInfo: "1000/day"
},

{
 id: 39,
 name: "Open Trivia API",
 description: "Provides trivia questions for quiz apps.",
 category: "Entertainment",
 pricing: "Free",
 tags: ["quiz"],
 baseUrl: "https://opentdb.com",
 documentationUrl: "https://opentdb.com/api_config.php",
 usageGuide:
 "No API key required.",
 exampleEndpoint: "/api.php",
 authRequired: false,
 rateLimitInfo: "Unlimited"
},

{
 id: 40,
 name: "JSON Placeholder",
 description: "Fake REST API useful for testing and prototyping.",
 category: "Development",
 pricing: "Free",
 tags: ["test"],
 baseUrl: "https://jsonplaceholder.typicode.com",
 documentationUrl: "https://jsonplaceholder.typicode.com/",
 usageGuide:
 "No API key required. Use freely for testing.",
 exampleEndpoint: "/posts",
 authRequired: false,
 rateLimitInfo: "Unlimited"
}

];
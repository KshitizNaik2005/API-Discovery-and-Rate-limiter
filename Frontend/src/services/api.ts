import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8080';

const client = axios.create({
  baseURL: API_BASE,
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

client.interceptors.request.use((config) => {
  const token = localStorage.getItem('authToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const getStats = () => client.get('/api/stats');
export const getLogs = (params?: { search?: string; page?: number }) =>
  client.get('/api/logs', { params });
export const getLimiterStatus = () => client.get('/api/rate-limiter/status');
export const getHealth = () => client.get('/api/health');
export const searchApis = (query: string) =>
  client.get('/api/discovery/search', { params: { q: query } });
export const testApi = (data: { endpoint: string; method: string; body?: string }) =>
  client.post('/api/test', data);
export const sendRateLimitRequest = (count?: number) =>
  client.post('/api/rate-limiter/test', { count: count || 1 });
export const getTrafficData = () => client.get('/api/traffic');

export default client;

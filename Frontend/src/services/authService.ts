import axios from 'axios';

const AUTH_BASE = 'http://localhost:5000';
const AUTH_TOKEN_KEY = 'authToken';

export type SignupData = {
  name: string;
  email: string;
  password: string;
};

export type LoginData = {
  email: string;
  password: string;
};

export async function signup(data: SignupData) {
  const response = await axios.post(`${AUTH_BASE}/api/auth/signup`, data);
  return response.data;
}

export async function login(data: LoginData) {
  const response = await axios.post(`${AUTH_BASE}/api/auth/login`, data);
  const token = response.data?.token;
  if (token) {
    localStorage.setItem(AUTH_TOKEN_KEY, token);
  }
  return response.data;
}

export function getAuthToken() {
  return localStorage.getItem(AUTH_TOKEN_KEY);
}

export function clearAuthToken() {
  localStorage.removeItem(AUTH_TOKEN_KEY);
}

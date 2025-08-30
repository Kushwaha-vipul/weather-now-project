import axios from 'axios';
const API_BASE_URL = 'http://localhost:5000/auth';

export async function signup(username, password) {
  const response = await axios.post(`${API_BASE_URL}/signup`, { username, password });
  return response.data;
}

export async function login(username, password) {
  const response = await axios.post(`${API_BASE_URL}/login`, { username, password });
  const { token } = response.data;
  if (token) {
    localStorage.setItem('token', token);
  }
  return token;
}

export function logout() {
  localStorage.removeItem('token');
}

export function getToken() {
  return localStorage.getItem('token');
}

export function isAuthenticated() {
  return !!getToken();
}

export async function fetchProtectedData() {
  const token = getToken();
  if (!token) throw new Error('Not authenticated');

  const response = await axios.get('http://localhost:5000/protected', {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
}

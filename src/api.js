// src/api.js
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3100/api',
});

// interceptor to attach token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token'); // where you saved it on login
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;

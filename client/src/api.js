import axios from 'axios';

// Use environment variable for API URL in production, localhost in development
const API_BASE_URL = import.meta.env.VITE_API_URL 
  ? `${import.meta.env.VITE_API_URL}/api`
  : 'http://localhost:5000/api';

const API = axios.create({ baseURL: API_BASE_URL });

API.interceptors.request.use((config) => {
  const token = localStorage.getItem('oralvis_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default API;

import axios from 'axios';
import { adminConfig } from '../app/config';

export const adminApiClient = axios.create({
  baseURL: adminConfig.apiUrl,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to attach JWT token
adminApiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('techverse_admin_token');
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor to handle session expiration
adminApiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      // Clear token if expired or unauthorized
      if (window.location.pathname !== '/login') {
        localStorage.removeItem('techverse_admin_token');
        localStorage.removeItem('techverse_admin_user');
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

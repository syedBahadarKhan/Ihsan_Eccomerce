import axios from 'axios';
import { appConfig } from '../app/config';

export const CUSTOMER_TOKEN_KEY = 'techverse_customer_token';
export const CUSTOMER_USER_KEY = 'techverse_customer_user';

export const apiClient = axios.create({
  baseURL: appConfig.apiUrl,
  headers: {
    'Content-Type': 'application/json'
  }
});

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem(CUSTOMER_TOKEN_KEY);
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

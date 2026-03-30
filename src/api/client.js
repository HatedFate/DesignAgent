import axios from 'axios';

export const apiClient = axios.create({
  baseURL: '/api',
  timeout: 120_000,
});

apiClient.interceptors.response.use(
  (res) => res,
  (error) => {
    const message =
      error.response?.data?.detail ||
      error.response?.data?.message ||
      error.message ||
      'API error';
    return Promise.reject(new Error(message));
  }
);
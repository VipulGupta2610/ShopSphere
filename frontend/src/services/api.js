import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    Accept: 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('shopsphere_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('shopsphere_token');
      localStorage.removeItem('shopsphere_user');
    }
    return Promise.reject(error);
  }
);

export const getErrorMessage = (error, fallback = 'Something went wrong. Please try again.') => {
  if (error?.response?.data?.errors) {
    const firstKey = Object.keys(error.response.data.errors)[0];
    if (firstKey && error.response.data.errors[firstKey]?.length) {
      return error.response.data.errors[firstKey][0];
    }
  }
  return error?.response?.data?.message || fallback;
};

export default api;

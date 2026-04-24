import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000';

const api = axios.create({
  baseURL: API_BASE_URL,
});

export const getKpis = () => api.get('/kpis');
export const getClusters = () => api.get('/clusters');
export const getRecommendations = (userId) => api.get(`/recommend/${userId}`);
export const predictPurchase = (userId) => api.get(`/predict/${userId}`);
export const getTransactions = (params) => api.get('/transactions', { params });

export default api;

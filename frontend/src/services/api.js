import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/';
    }
    return Promise.reject(error);
  }
);

// Campaigns API
export const campaignsAPI = {
  getAll: (params = {}) => api.get('/campaigns', { params }),
  getById: (id) => api.get(`/campaigns/${id}`),
  create: (data) => api.post('/campaigns', data),
  update: (id, data) => api.put(`/campaigns/${id}`, data),
  delete: (id) => api.delete(`/campaigns/${id}`),
};

// Performance metrics API
export const performanceAPI = {
  getByCampaign: (campaignId, params = {}) =>
    api.get(`/campaigns/${campaignId}/metrics`, { params }),
  getTrend: (params = {}) => api.get('/performance/trend', { params }),
};

// Alerts API
export const alertsAPI = {
  getAll: (params = {}) => api.get('/alerts', { params }),
  markAsRead: (id) => api.put(`/alerts/${id}/read`),
  markAllAsRead: () => api.put('/alerts/read-all'),
  getUnreadCount: () => api.get('/alerts/unread-count'),
};

// Auth API
export const authAPI = {
  login: (email, password) => api.post('/auth/login', { email, password }),
  register: (data) => api.post('/auth/register', data),
};

// AI API
export const aiAPI = {
  generateBrief: (data) => {
    const baseUrl = API_URL.replace('/api', '');
    return axios.post(`${baseUrl}/generate/brief`, data);
  },
  generateCopy: (data) => {
    const baseUrl = API_URL.replace('/api', '');
    return axios.post(`${baseUrl}/generate/copy`, data);
  },
  generateSocial: (data) => {
    const baseUrl = API_URL.replace('/api', '');
    return axios.post(`${baseUrl}/generate/social`, data);
  },
  generateHashtags: (data) => {
    const baseUrl = API_URL.replace('/api', '');
    return axios.post(`${baseUrl}/generate/hashtags`, data);
  },
};

export default api;

import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data)
};

export const establishmentAPI = {
  getAll: () => api.get('/establishments'),
  getById: (id) => api.get(`/establishments/${id}`),
  create: (data) => api.post('/establishments', data),
  update: (id, data) => api.put(`/establishments/${id}`, data),
  delete: (id) => api.delete(`/establishments/${id}`)
};

export const reviewAPI = {
  create: (data) => api.post('/reviews', data),
  getByEstablishment: (id) => api.get(`/reviews/establishment/${id}`),
  update: (id, data) => api.put(`/reviews/${id}`, data),
  delete: (id) => api.delete(`/reviews/${id}`)
};

export const userAPI = {
  search: (q) => api.get('/users/search', { params: { q } }),
  getProfile: (id) => api.get(`/users/${id}`),
  getCurrentProfile: () => api.get('/users/me/profile'),
  updateProfile: (id, data) => api.put(`/users/${id}`, data)
};

export default api;

import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: false,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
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

// Auth endpoints
export const authAPI = {
  login: (email, password) =>
    api.post('/auth/login', { email, password }),
  logout: () =>
    api.post('/auth/logout'),
  getUser: () =>
    api.get('/auth/user'),
};

// Menu endpoints
export const menuAPI = {
  getCategories: () =>
    api.get('/menu/categories'),
  getMenuItems: (categoryId = null) => {
    if (categoryId) {
      return api.get(`/menu/items?category_id=${categoryId}`);
    }
    return api.get('/menu/items');
  },
  getMenuItemById: (id) =>
    api.get(`/menu/items/${id}`),
  createMenuItem: (data) =>
    api.post('/menu/items', data),
  updateMenuItem: (id, data) =>
    api.put(`/menu/items/${id}`, data),
  deleteMenuItem: (id) =>
    api.delete(`/menu/items/${id}`),
  toggleAvailability: (id) =>
    api.patch(`/menu/items/${id}/toggle-availability`),
};

// Order endpoints
export const orderAPI = {
  createOrder: (data) =>
    api.post('/orders', data),
  getOrders: () =>
    api.get('/orders'),
  getOrdersByTable: (tableId) =>
    api.get(`/orders/${tableId}`),
  getOrderById: (id) =>
    api.get(`/orders/detail/${id}`),
  updateOrderStatus: (id, status) =>
    api.put(`/orders/${id}/status`, { status }),
  getActiveOrders: () =>
    api.get('/orders/active'),
};

// Table endpoints
export const tableAPI = {
  getTables: () =>
    api.get('/tables'),
  getTableById: (id) =>
    api.get(`/tables/${id}`),
  createTable: (data) =>
    api.post('/tables', data),
  updateTable: (id, data) =>
    api.put(`/tables/${id}`, data),
  deleteTable: (id) =>
    api.delete(`/tables/${id}`),
  generateQrCode: (id) =>
    api.post(`/tables/${id}/qr`),
  getQrCode: (id) =>
    api.get(`/tables/${id}/qr`),
  updateTableStatus: (id, status) =>
    api.patch(`/tables/${id}/status`, { status }),
};

export default api;

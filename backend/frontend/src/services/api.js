import axios from 'axios';

const API_BASE_URL = '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  register: (data) => api.post('/user/register', data),
  login: (data) => api.post('/user/login', data),
  getProfile: () => api.get('/user/profile'),
};

// Product API
export const productAPI = {
  getAll: () => api.get('/product'),
  getById: (id) => api.get(`/product/${id}`),
  create: (data) => api.post('/product', data),
  update: (id, data) => api.put(`/product/${id}`, data),
  delete: (id) => api.delete(`/product/${id}`),
};

// Cart API
export const cartAPI = {
  getCart: (userId) => api.get(`/cart/${userId}`),
  addItem: (data) => api.post('/cart', data),
  updateItem: (data) => api.put('/cart', data),
  removeItem: (data) => api.delete('/cart', { data }),
};

// Order API
export const orderAPI = {
  placeOrder: (data) => api.post('/order', data),
  getUserOrders: (userId) => api.get(`/order/user/${userId}`),
  getAllOrders: () => api.get('/order'),
};

// Inventory API
export const inventoryAPI = {
  getAll: () => api.get('/inventory'),
  getByProductId: (productId) => api.get(`/inventory/${productId}`),
  addOrUpdate: (data) => api.post('/inventory', data),
};

// Payment API
export const paymentAPI = {
  getStatus: (orderId) => api.get(`/payment/${orderId}`),
};

export default api;

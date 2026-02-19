import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
});

// ── Clients ──────────────────────────────────────────────────────────────────
export const clientsApi = {
  getAll: () => api.get('/clients').then(r => r.data),
  getById: (id) => api.get(`/clients/${id}`).then(r => r.data),
};

// ── Items ────────────────────────────────────────────────────────────────────
export const itemsApi = {
  getAll: () => api.get('/items').then(r => r.data),
};

// ── Sales Orders ─────────────────────────────────────────────────────────────
export const ordersApi = {
  getAll: () => api.get('/orders').then(r => r.data),
  getById: (id) => api.get(`/orders/${id}`).then(r => r.data),
  create: (data) => api.post('/orders', data).then(r => r.data),
  update: (id, data) => api.put(`/orders/${id}`, data).then(r => r.data),
  delete: (id) => api.delete(`/orders/${id}`),
};

export default api;

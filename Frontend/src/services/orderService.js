import api from './api.js';

export const orderService = {
  createOrder: (payload) => api.post('/orders', payload),
  getOrders: () => api.get('/orders'),
  updateOrderStatus: (id, payload) => api.put(`/orders/${id}/status`, payload)
};

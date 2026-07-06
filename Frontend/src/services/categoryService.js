import api from './api.js';

export const categoryService = {
  getCategories: () => api.get('/categories'),
  createCategory: (payload) => api.post('/categories', payload),
  updateCategory: (id, payload) => api.put(`/categories/${id}`, payload)
};

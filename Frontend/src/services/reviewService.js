import api from './api.js';

export const reviewService = {
  createReview: (payload) => api.post('/reviews', payload),
  getReviews: (params) => api.get('/reviews', { params }),
  approveReview: (id) => api.put(`/reviews/${id}/approve`)
};

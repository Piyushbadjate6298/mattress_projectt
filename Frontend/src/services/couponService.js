import api from './api.js';

export const couponService = {
  validateCoupon: (code) => api.post('/coupons/validate', { code }),
  createCoupon: (payload) => api.post('/coupons', payload),
  getCoupons: () => api.get('/coupons')
};

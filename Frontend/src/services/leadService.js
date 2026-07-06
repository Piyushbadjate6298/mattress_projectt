import api from './api.js';

export const leadService = {
  createLead: (payload) => api.post('/leads', payload),
  getLeads: () => api.get('/leads'),
  updateLeadStatus: (id, payload) => api.put(`/leads/${id}/status`, payload)
};

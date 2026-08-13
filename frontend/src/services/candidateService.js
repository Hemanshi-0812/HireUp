import api from './api';

export const getCandidates = (params = {}) => api.get('/admins/candidates', { params });

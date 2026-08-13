import api from './api';

export const getJobs = () => api.get('/admins/jobs');
export const deleteJob = (id) => api.delete(`/admins/jobs/${id}`);

// NOTE: backend TODO — /recruiters/jobs exists but is locked to authorize('Recruiter'),
// so an Admin token 403s there. Add admin-accessible POST/PUT /admins/jobs instead.
export const createJob = (data) => api.post('/admins/jobs', data);
export const updateJob = (id, data) => api.put(`/admins/jobs/${id}`, data);
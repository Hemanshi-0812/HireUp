import api from './api';

// No dedicated recruiter endpoint exists — recruiters are just Users with
// role: 'Recruiter', so we reuse the admin users endpoint and filter client-side.
export const getRecruiters = () =>
  api.get('/admins/users').then((res) => ({
    ...res,
    data: res.data.filter((u) => u.role === 'Recruiter'),
  }));

export const deleteRecruiter = (id) => api.delete(`/admins/users/${id}`);

// NOTE: backend TODO — no create/update/assign-company endpoint exists yet.
export const createRecruiter = (data) => api.post('/admins/users', { ...data, role: 'Recruiter' });
export const updateRecruiter = (id, data) => api.put(`/admins/users/${id}`, data);
import api from './api';

export const getUsers = (params) => api.get('/admins/users', { params });
export const deleteUser = (id) => api.delete(`/admins/users/${id}`);

// NOTE: no backend routes exist for these two yet.
// Add POST /admins/users and PUT /admins/users/:id to adminController + adminRoutes
// before wiring Add/Edit User to actually persist.
export const createUser = (data) => api.post('/admins/users', data);
export const updateUser = (id, data) => api.put(`/admins/users/${id}`, data);
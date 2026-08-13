import api from './api';

const BASE = '/admins/skills';

export const getSkills = (params = {}) => api.get(BASE, { params });
export const getSkillById = (id) => api.get(`${BASE}/${id}`);
export const createSkill = (data) => api.post(BASE, data);
export const updateSkill = (id, data) => api.put(`${BASE}/${id}`, data);
export const deleteSkill = (id) => api.delete(`${BASE}/${id}`);

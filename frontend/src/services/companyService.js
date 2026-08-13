import api from './api';

export const getCompanies = () => api.get('/admins/companies');
export const getCompanyRecruiters = (id) => api.get(`/admins/companies/${id}/recruiters`);
export const createCompany = (data) => api.post('/admins/companies', data);
export const updateCompany = (id, data) => api.put(`/admins/companies/${id}`, data);
export const deleteCompany = (id) => api.delete(`/admins/companies/${id}`);

export const uploadCompanyLogo = (id, file) => {
    const formData = new FormData();
    formData.append('logo', file);
    return api.post(`/admins/companies/${id}/logo`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
    });
};
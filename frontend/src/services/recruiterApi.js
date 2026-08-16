import api from './api';

// ---- Dashboard ----
export const getDashboardStats = () => api.get('/recruiters/dashboard');

// ---- Company profile ----
export const getCompanyProfile = () => api.get('/recruiters/company');
export const saveCompanyProfile = (data) => api.post('/recruiters/company', data);

// ---- Jobs (CRUD) ----
export const getRecruiterJobs = () => api.get('/recruiters/jobs');
export const createJob = (data) => api.post('/recruiters/jobs', data);
export const updateJob = (id, data) => api.put(`/recruiters/jobs/${id}`, data);
export const deleteJob = (id) => api.delete(`/recruiters/jobs/${id}`);

// ---- Applicants / ATS workflow ----
export const getApplicants = (jobId) => api.get(`/recruiters/jobs/${jobId}/applicants`);
export const updateApplicationStatus = (applicationId, status, notes) =>
    api.put(`/recruiters/applications/${applicationId}`, { status, notes });
export const shortlistApplication = (applicationId) =>
    api.put(`/recruiters/applications/${applicationId}/shortlist`);
export const rejectApplication = (applicationId, reason) =>
    api.put(`/recruiters/applications/${applicationId}/reject`, { reason });

// ---- AI candidate matching / recommendations ----
export const getCandidateRecommendations = (jobId) =>
    api.get(`/recruiters/jobs/${jobId}/recommendations`);
export const analyzeApplication = (applicationId) =>
    api.post(`/ai/analyze/${applicationId}`);
export const getAIReport = (applicationId) =>
    api.get(`/ai/reports/${applicationId}`);

// ---- AI job description generation ----
export const generateJobDescription = (title, requirements, companyName) =>
    api.post('/ai/generate-jd', {
        title,
        skills: requirements,
        companyName: companyName || 'Our Company',
    });

// ---- Interview scheduling ----
export const getRecruiterInterviews = (params) => api.get('/recruiters/interviews', { params });
export const getCandidateInterviews = () => api.get('/candidates/interviews');
export const scheduleInterview = (data) => api.post('/recruiters/interviews', data);
export const updateInterview = (id, data) => api.put(`/recruiters/interviews/${id}`, data);

// ---- Notifications ----
export const getNotifications = () => api.get('/notifications');
export const markNotificationRead = (id) => api.put(`/notifications/${id}/read`);

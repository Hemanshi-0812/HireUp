import api from './api';

// Reports here are read-only aggregate views, not stored entities —
// createReport/deleteReport from the old stub don't correspond to anything real.
export const getReports = () => api.get('/admins/reports');
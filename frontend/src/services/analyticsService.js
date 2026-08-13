import api from './api';

const normalizeAnalyticsPayload = (payload = {}) => {
  if (!payload || typeof payload !== 'object') {
    return { stats: {}, charts: {} };
  }

  if (payload.stats || payload.charts) {
    return {
      stats: payload.stats || {},
      charts: payload.charts || {},
    };
  }

  return {
    stats: {
      users: {
        candidates: 0,
        recruiters: 0,
        total: payload.userCount ?? 0,
      },
      jobs: payload.jobCount ?? 0,
      applications: payload.applicationCount ?? 0,
      companies: payload.companyCount ?? 0,
      openJobs: payload.openJobCount ?? 0,
    },
    charts: {
      applicationsOverTime: Array.isArray(payload.applicationsOverTime) ? payload.applicationsOverTime : [],
      jobsByType: Array.isArray(payload.jobsByType) ? payload.jobsByType : [],
    },
  };
};

export const getDashboardAnalytics = async () => {
  const res = await api.get('/admins/analytics');

  return {
    ...res,
    data: normalizeAnalyticsPayload(res.data),
  };
};
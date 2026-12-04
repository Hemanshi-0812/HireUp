const API_URL = import.meta.env.VITE_API_URL || '/api';

export const fetchCandidateDashboard = async () => {
  // We'll mock the auth token or assume it's in localStorage for now
  const token = localStorage.getItem('token');
  
  const response = await fetch(`${API_URL}/dashboard/candidate`, {
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error('Failed to fetch dashboard data');
  }

  const data = await response.json();
  return data.data;
};

export const fetchDashboardScores = async () => {
  const token = localStorage.getItem('token');
  const response = await fetch(`${API_URL}/dashboard/scores`, {
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error('Failed to fetch dashboard scores');
  }

  const data = await response.json();
  return data.data;
};

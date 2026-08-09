const API_URL = import.meta.env.VITE_API_URL || '/api';

export const getAuthHeaders = (): Record<string, string> => {
  const authString = localStorage.getItem('user');
  if (authString) {
    const auth = JSON.parse(authString);
    if (auth && auth.token) {
      return {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${auth.token}`,
      };
    }
  }
  return { 'Content-Type': 'application/json' };
};

export const searchJobs = async (params: any = {}) => {
  const query = new URLSearchParams();
  Object.keys(params).forEach(key => {
    if (params[key]) {
      query.append(key, params[key]);
    }
  });

  const res = await fetch(`${API_URL}/jobs?${query.toString()}`, {
    headers: getAuthHeaders(),
  });
  
  if (!res.ok) {
    const errorData = await res.json();
    throw new Error(errorData.message || 'Failed to search jobs');
  }
  return res.json();
};

export const getJobById = async (id: string) => {
  const res = await fetch(`${API_URL}/jobs/${id}`, {
    headers: getAuthHeaders(),
  });
  if (!res.ok) throw new Error('Failed to fetch job details');
  return res.json();
};

export const applyForJob = async (jobId: string, resumeData?: any) => {
  const res = await fetch(`${API_URL}/candidates/applications/${jobId}`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(resumeData || {})
  });
  if (!res.ok) {
    const errorData = await res.json();
    throw new Error(errorData.message || 'Failed to apply for job');
  }
  return res.json();
};

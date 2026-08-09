const API_URL = import.meta.env.VITE_API_URL || '/api';

export const getRecruiterHeaders = (): Record<string, string> => {
  const authString = localStorage.getItem('recruiterAuth');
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

export const requestAccess = async (data: any) => {
  const res = await fetch(`${API_URL}/recruiter/request-access`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const errorData = await res.json();
    throw new Error(errorData.message || 'Failed to submit request');
  }
  return res.json();
};

export const loginRecruiter = async (email: string, password: string) => {
  const res = await fetch(`${API_URL}/recruiter/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  if (!res.ok) {
    const errorData = await res.json();
    throw new Error(errorData.message || 'Login failed');
  }
  return res.json();
};

export const setNewPassword = async (tempToken: string, newPassword: string) => {
  const res = await fetch(`${API_URL}/recruiter/set-new-password`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ tempToken, newPassword }),
  });
  if (!res.ok) {
    const errorData = await res.json();
    throw new Error(errorData.message || 'Failed to set password');
  }
  return res.json();
};

export const getDashboardStats = async () => {
  const res = await fetch(`${API_URL}/recruiter/dashboard/stats`, {
    headers: getRecruiterHeaders(),
  });
  if (!res.ok) throw new Error('Failed to fetch dashboard stats');
  return res.json();
};

export const getProfile = async () => {
  const res = await fetch(`${API_URL}/recruiter/profile`, {
    headers: getRecruiterHeaders(),
  });
  if (!res.ok) throw new Error('Failed to fetch profile');
  return res.json();
};

export const updateProfile = async (data: any) => {
  const res = await fetch(`${API_URL}/recruiter/profile`, {
    method: 'PATCH',
    headers: getRecruiterHeaders(),
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to update profile');
  return res.json();
};

// Jobs
export const createJob = async (data: any) => {
  const res = await fetch(`${API_URL}/recruiter/jobs`, {
    method: 'POST',
    headers: getRecruiterHeaders(),
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to create job');
  return res.json();
};

export const getRecruiterJobs = async (params: any = {}) => {
  const query = new URLSearchParams(params).toString();
  const res = await fetch(`${API_URL}/recruiter/jobs?${query}`, {
    headers: getRecruiterHeaders(),
  });
  if (!res.ok) throw new Error('Failed to fetch jobs');
  return res.json();
};

export const getJobById = async (id: string) => {
  const res = await fetch(`${API_URL}/recruiter/jobs/${id}`, {
    headers: getRecruiterHeaders(),
  });
  if (!res.ok) throw new Error('Failed to fetch job');
  return res.json();
};

export const updateJob = async (id: string, data: any) => {
  const res = await fetch(`${API_URL}/recruiter/jobs/${id}`, {
    method: 'PATCH',
    headers: getRecruiterHeaders(),
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to update job');
  return res.json();
};

export const updateJobStatus = async (id: string, status: string) => {
  const res = await fetch(`${API_URL}/recruiter/jobs/${id}/status`, {
    method: 'PATCH',
    headers: getRecruiterHeaders(),
    body: JSON.stringify({ status }),
  });
  if (!res.ok) throw new Error('Failed to update job status');
  return res.json();
};

export const deleteJob = async (id: string) => {
  const res = await fetch(`${API_URL}/recruiter/jobs/${id}`, {
    method: 'DELETE',
    headers: getRecruiterHeaders(),
  });
  if (!res.ok) {
    const errorData = await res.json();
    throw new Error(errorData.message || 'Failed to delete job');
  }
  return res.json();
};

export const getJobApplicants = async (id: string) => {
  const res = await fetch(`${API_URL}/recruiter/jobs/${id}/applicants`, {
    headers: getRecruiterHeaders(),
  });
  if (!res.ok) throw new Error('Failed to fetch applicants');
  return res.json();
};

export const updateApplicantStatus = async (applicationId: string, status: string) => {
  const res = await fetch(`${API_URL}/recruiter/applicants/${applicationId}/status`, {
    method: 'PATCH',
    headers: getRecruiterHeaders(),
    body: JSON.stringify({ status }),
  });
  if (!res.ok) throw new Error('Failed to update applicant status');
  return res.json();
};

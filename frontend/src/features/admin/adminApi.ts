const API_URL = import.meta.env.VITE_API_URL || '/api';

const getHeaders = (): Record<string, string> => {
  const adminString = localStorage.getItem('adminAuth');
  if (adminString) {
    const admin = JSON.parse(adminString);
    if (admin && admin.token) {
      return {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${admin.token}`,
      };
    }
  }
  return { 'Content-Type': 'application/json' };
};

export const adminLogin = async (email: string, password: string) => {
  const res = await fetch(`${API_URL}/admin/login`, {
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

export const getDashboardStats = async () => {
  const res = await fetch(`${API_URL}/admin/analytics`, {
    headers: getHeaders(),
  });
  if (!res.ok) throw new Error('Failed to fetch dashboard stats');
  return res.json();
};

export const getCompanies = async (status?: string, search?: string) => {
  let url = `${API_URL}/admin/companies?limit=100`;
  if (status) url += `&status=${status}`;
  if (search) url += `&search=${search}`;
  
  const res = await fetch(url, { headers: getHeaders() });
  if (!res.ok) throw new Error('Failed to fetch companies');
  return res.json();
};

export const updateCompanyStatus = async (companyId: string, action: 'approve' | 'reject' | 'suspend') => {
  const res = await fetch(`${API_URL}/admin/companies/${companyId}/${action}`, {
    method: 'PATCH',
    headers: getHeaders(),
  });
  if (!res.ok) throw new Error(`Failed to ${action} company`);
  return res.json();
};

export const getUsers = async () => {
  const res = await fetch(`${API_URL}/admin/users`, { headers: getHeaders() });
  if (!res.ok) throw new Error('Failed to fetch users');
  return res.json();
};

export const deleteUser = async (userId: string) => {
  const res = await fetch(`${API_URL}/admin/users/${userId}`, {
    method: 'DELETE',
    headers: getHeaders(),
  });
  if (!res.ok) throw new Error('Failed to delete user');
  return res.json();
};

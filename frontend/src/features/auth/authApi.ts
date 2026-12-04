const API_URL = import.meta.env.VITE_API_URL || '/api';

export interface AuthUser {
  _id: string;
  name: string;
  email: string;
  role: 'Candidate' | 'Recruiter' | 'Admin';
  token: string;
  avatar?: string;
}

export const login = async (email: string, password: string): Promise<AuthUser> => {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Login failed');
  return data;
};

export const register = async (payload: {
  name: string;
  email: string;
  password: string;
  role: string;
}): Promise<AuthUser> => {
  const res = await fetch(`${API_URL}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Registration failed');
  return data;
};

export const saveAuthSession = (user: AuthUser) => {
  localStorage.setItem('token', user.token);
  localStorage.setItem('user', JSON.stringify({
    _id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    avatar: user.avatar,
  }));
};

export const getStoredUser = () => {
  const raw = localStorage.getItem('user');
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
};

export const clearAuthSession = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
};

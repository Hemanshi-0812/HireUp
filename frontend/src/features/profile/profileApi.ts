import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

const API_URL = import.meta.env.VITE_API_URL || '/api';

const getHeaders = () => ({
  'Content-Type': 'application/json',
  Authorization: `Bearer ${localStorage.getItem('token')}`,
});

export const fetchProfile = async () => {
  const res = await fetch(`${API_URL}/candidates/profile`, { headers: getHeaders() });
  if (!res.ok) throw new Error('Failed to fetch profile');
  return res.json();
};

export const updateProfile = async (data: Record<string, unknown>) => {
  const res = await fetch(`${API_URL}/candidates/profile`, {
    method: 'PUT',
    headers: getHeaders(),
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || 'Failed to update profile');
  }
  return res.json();
};

export const useProfileQuery = () =>
  useQuery({ queryKey: ['profile'], queryFn: fetchProfile });

export const useUpdateProfile = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updateProfile,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['profile'] });
      queryClient.invalidateQueries({ queryKey: ['candidateDashboard'] });
    },
  });
};

export const fetchResumes = async () => {
  const res = await fetch(`${API_URL}/resumes`, { headers: getHeaders() });
  if (!res.ok) throw new Error('Failed to fetch resumes');
  const json = await res.json();
  return json.data || [];
};

export const uploadResume = async (file: File) => {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('title', file.name);

  const res = await fetch(`${API_URL}/resumes/upload`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${localStorage.getItem('token')}`,
      // Do not set Content-Type for FormData, browser sets it automatically with boundary
    },
    body: formData,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || 'Failed to upload resume');
  }
  return res.json();
};

export const useResumesQuery = () =>
  useQuery({ queryKey: ['resumes'], queryFn: fetchResumes });

export const useUploadResume = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: uploadResume,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['resumes'] });
      queryClient.invalidateQueries({ queryKey: ['profile'] });
    },
  });
};

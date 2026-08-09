import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

const API_URL = '/api';

const getHeaders = () => ({
  'Content-Type': 'application/json',
  Authorization: `Bearer ${localStorage.getItem('token')}`
});

// Since the candidate profile endpoint already returns the user object, we can just use that 
// to fetch existing skills. But for extraction and comparison we need new endpoints.

export const getProfile = async () => {
  const res = await fetch(`${API_URL}/candidates/profile`, { headers: getHeaders() });
  if (!res.ok) throw new Error('Failed to fetch profile');
  return res.json();
};

export const extractSkills = async (data: { resumeId: string }) => {
  const res = await fetch(`${API_URL}/resumes/${data.resumeId}/skills/extract`, {
    method: 'POST',
    headers: getHeaders(),
  });
  if (!res.ok) throw new Error('Failed to extract skills');
  const json = await res.json();
  return json.data;
};

export const getExtractedSkills = async (resumeId: string) => {
  const res = await fetch(`${API_URL}/resumes/${resumeId}/skills`, {
    headers: getHeaders(),
  });
  if (!res.ok) throw new Error('Failed to fetch extracted skills');
  const json = await res.json();
  return json.data;
};

export const compareSkills = async (data: { resumeId: string; jobDescription: string }) => {
  const res = await fetch(`${API_URL}/resumes/${data.resumeId}/skills/gap-analysis`, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify({ job_description_text: data.jobDescription })
  });
  if (!res.ok) throw new Error('Failed to compare skills');
  const json = await res.json();
  return json.data;
};

export const useExtractSkills = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: extractSkills,
    onSuccess: (_, variables) => {
        queryClient.invalidateQueries({ queryKey: ['skills', variables.resumeId] });
    },
  });
};

export const useCompareSkills = () => {
  return useMutation({
    mutationFn: compareSkills,
  });
};

export const useProfile = () => useQuery({ queryKey: ['profile'], queryFn: getProfile });

export const useExtractedSkills = (resumeId: string) => {
  return useQuery({
    queryKey: ['skills', resumeId],
    queryFn: () => getExtractedSkills(resumeId),
    enabled: !!resumeId
  });
};

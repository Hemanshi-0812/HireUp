import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

const API_URL = import.meta.env.VITE_API_URL || '/api';

const getHeaders = (isFormData = false) => {
  const token = localStorage.getItem('token');
  const headers: any = {
    Authorization: `Bearer ${token}`,
  };
  if (!isFormData) {
    headers['Content-Type'] = 'application/json';
  }
  return headers;
};

// API Calls
export const fetchResumes = async () => {
  const res = await fetch(`${API_URL}/resumes`, { headers: getHeaders() });
  if (!res.ok) throw new Error('Failed to fetch resumes');
  const json = await res.json();
  return json.data;
};

export const uploadResume = async ({ file, title, resumeId, onProgress }: { file: File, title?: string, resumeId?: string, onProgress?: (percent: number) => void }) => {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    const token = localStorage.getItem('token');
    
    xhr.open('POST', `${API_URL}/resumes/upload`);
    xhr.setRequestHeader('Authorization', `Bearer ${token}`);
    
    xhr.upload.onprogress = (e) => {
      if (e.lengthComputable && onProgress) {
        const percentComplete = Math.round((e.loaded / e.total) * 100);
        onProgress(percentComplete);
      }
    };
    
    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        resolve(JSON.parse(xhr.responseText));
      } else {
        let message = 'Upload failed';
        try {
          const parsed = JSON.parse(xhr.responseText);
          message = parsed.message || message;
        } catch {
          // keep default message
        }
        if (xhr.status === 401) message = 'Please sign in again to upload your resume.';
        reject(new Error(message));
      }
    };
    
    xhr.onerror = () => reject(new Error('Network error during upload'));

    const formData = new FormData();
    formData.append('file', file);
    if (title) formData.append('title', title);
    if (resumeId) formData.append('resumeId', resumeId);
    
    xhr.send(formData);
  });
};

export const deleteResume = async (id: string) => {
  const res = await fetch(`${API_URL}/resumes/${id}`, { method: 'DELETE', headers: getHeaders() });
  if (!res.ok) throw new Error('Failed to delete resume');
};

export const renameResume = async ({ id, title }: { id: string, title: string }) => {
  const res = await fetch(`${API_URL}/resumes/${id}/rename`, { 
    method: 'PUT', 
    headers: getHeaders(),
    body: JSON.stringify({ title })
  });
  if (!res.ok) throw new Error('Failed to rename resume');
};

export const duplicateResume = async (id: string) => {
  const res = await fetch(`${API_URL}/resumes/${id}/duplicate`, { method: 'POST', headers: getHeaders() });
  if (!res.ok) throw new Error('Failed to duplicate resume');
};

export const setDefaultResume = async (id: string) => {
  const res = await fetch(`${API_URL}/resumes/${id}/default`, { method: 'PUT', headers: getHeaders() });
  if (!res.ok) throw new Error('Failed to set default resume');
};

export const updatePrivacy = async ({ id, privacy }: { id: string, privacy: string }) => {
  const res = await fetch(`${API_URL}/resumes/${id}/privacy`, { 
    method: 'PUT', 
    headers: getHeaders(),
    body: JSON.stringify({ privacy })
  });
  if (!res.ok) throw new Error('Failed to update privacy');
};

export const parseResume = async (id: string) => {
  const res = await fetch(`${API_URL}/resumes/${id}/parse`, { method: 'POST', headers: getHeaders() });
  if (!res.ok) throw new Error('Failed to parse resume');
  const json = await res.json();
  return json.data;
};

export const autoFillProfile = async (data: any) => {
  const res = await fetch(`${API_URL}/candidates/profile/auto-fill`, { 
    method: 'PUT', 
    headers: getHeaders(),
    body: JSON.stringify(data)
  });
  if (!res.ok) throw new Error('Failed to auto-fill profile');
};

export const fetchResumeAnalysis = async (id: string) => {
  const res = await fetch(`${API_URL}/resumes/${id}/analysis`, { headers: getHeaders() });
  if (!res.ok) throw new Error('Failed to fetch resume analysis');
  const json = await res.json();
  return json.data;
};

export const analyzeResume = async (id: string) => {
  const res = await fetch(`${API_URL}/resumes/${id}/analyze`, { method: 'POST', headers: getHeaders() });
  if (!res.ok) throw new Error('Failed to analyze resume');
  const json = await res.json();
  return json.data;
};

export const matchJob = async (id: string, jobId: string) => {
  const res = await fetch(`${API_URL}/resumes/${id}/match-job`, { 
    method: 'POST', 
    headers: getHeaders(),
    body: JSON.stringify({ jobId }) 
  });
  if (!res.ok) throw new Error('Failed to match job');
  const json = await res.json();
  return json.data;
};

export const improveResume = async (id: string, data: { section: string, currentText: string }) => {
  const res = await fetch(`${API_URL}/resumes/${id}/improve`, { 
    method: 'POST', 
    headers: getHeaders(),
    body: JSON.stringify(data)
  });
  if (!res.ok) throw new Error('Failed to improve resume');
  const json = await res.json();
  return json.data;
};

// React Query Hooks
export const useResumes = () => useQuery({ queryKey: ['resumes'], queryFn: fetchResumes });

export const useUploadResume = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: uploadResume,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['resumes'] });
      queryClient.invalidateQueries({ queryKey: ['candidateDashboard'] });
      queryClient.invalidateQueries({ queryKey: ['profile'] });
    },
  });
};

export const useDeleteResume = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteResume,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['resumes'] }),
  });
};

export const useRenameResume = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: renameResume,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['resumes'] }),
  });
};

export const useDuplicateResume = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: duplicateResume,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['resumes'] }),
  });
};

export const useSetDefaultResume = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: setDefaultResume,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['resumes'] }),
  });
};

export const useUpdatePrivacy = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updatePrivacy,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['resumes'] }),
  });
};

export const useParseResume = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: parseResume,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['resumes'] }),
  });
};

export const useAutoFillProfile = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: autoFillProfile,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['profile'] });
      queryClient.invalidateQueries({ queryKey: ['candidateDashboard'] });
    },
  });
};

export const useResumeAnalysis = (id: string | null) => 
  useQuery({ 
    queryKey: ['resumeAnalysis', id], 
    queryFn: () => fetchResumeAnalysis(id!),
    enabled: !!id
  });

export const useAnalyzeResume = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: analyzeResume,
    onSuccess: (_, id) => queryClient.invalidateQueries({ queryKey: ['resumeAnalysis', id] }),
  });
};

export const useMatchJob = () => {
  return useMutation({
    mutationFn: (variables: { id: string, jobId: string }) => matchJob(variables.id, variables.jobId),
  });
};

export const useImproveResume = () => {
  return useMutation({
    mutationFn: (variables: { id: string, data: { section: string, currentText: string } }) => improveResume(variables.id, variables.data),
  });
};

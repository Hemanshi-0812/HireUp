import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

const API_URL = import.meta.env.VITE_API_URL || '/api';

const getHeaders = () => {
    const token = localStorage.getItem('token');
    return {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
    };
};

export const generatePlan = async (data: any) => {
    const res = await fetch(`${API_URL}/placement-calendar/generate`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify(data)
    });
    if (!res.ok) throw new Error('Failed to generate calendar');
    const json = await res.json();
    return json.data;
};

export const getPlan = async (planId: string) => {
    const res = await fetch(`${API_URL}/placement-calendar/${planId}`, {
        headers: getHeaders()
    });
    if (!res.ok) throw new Error('Failed to fetch calendar');
    const json = await res.json();
    return json.data;
};

export const updateEntry = async ({ entryId, status }: { entryId: string, status: string }) => {
    const res = await fetch(`${API_URL}/placement-calendar/entries/${entryId}`, {
        method: 'PATCH',
        headers: getHeaders(),
        body: JSON.stringify({ status })
    });
    if (!res.ok) throw new Error('Failed to update entry');
    const json = await res.json();
    return json.data;
};

export const regeneratePlan = async ({ planId, data }: { planId: string, data: any }) => {
    const res = await fetch(`${API_URL}/placement-calendar/${planId}/regenerate`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify(data)
    });
    if (!res.ok) throw new Error('Failed to regenerate calendar');
    const json = await res.json();
    return json.data;
};

// React Query Hooks
export const useGeneratePlan = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: generatePlan,
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ['placementCalendar'] }),
    });
};

export const usePlan = (planId: string) => {
    return useQuery({
        queryKey: ['placementCalendar', planId],
        queryFn: () => getPlan(planId),
        enabled: !!planId
    });
};

export const useUpdateEntry = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: updateEntry,
        onSuccess: (data) => queryClient.invalidateQueries({ queryKey: ['placementCalendar', data.planId] }),
    });
};

export const useRegeneratePlan = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: regeneratePlan,
        onSuccess: (_, variables) => queryClient.invalidateQueries({ queryKey: ['placementCalendar', variables.planId] }),
    });
};

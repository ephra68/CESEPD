import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/lib/api-client';

interface Stats {
  years_experience: number;
  projects_completed: number;
  consultants: number;
  countries: number;
}

export function useStats() {
  return useQuery({
    queryKey: ['stats'],
    queryFn: async () => {
      const response = await apiClient.get<Stats>('/stats');
      return apiClient.unwrapResponse<Stats>(response);
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}
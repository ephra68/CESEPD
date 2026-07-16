import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/lib/api-client';

interface AdminStats {
  services: number;
  publications: number;
  opportunities: number;
  trainings: number;
  team: number;
  messages: number;
  projects: {
    in_progress: number;
    completed: number;
    upcoming: number;
  };
}

export function useAdminStats() {
  return useQuery({
    queryKey: ['admin', 'stats'],
    queryFn: async () => {
      // Récupérer les stats depuis l'API
      const response = await apiClient.get<AdminStats>('/admin/stats');
      return apiClient.unwrapResponse<AdminStats>(response);
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: 1,
  });
}
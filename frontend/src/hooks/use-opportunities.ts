import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/lib/api-client';

export function useOpportunities() {
  return useQuery({
    queryKey: ['opportunities'],
    queryFn: async () => {
      try {
        const response = await apiClient.get<any[]>('/opportunities');
        return apiClient.unwrapResponse<any[]>(response);
      } catch {
        console.warn('API non disponible, aucune opportunité disponible');
        return [];
      }
    },
    staleTime: 5 * 60 * 1000,
  });
}
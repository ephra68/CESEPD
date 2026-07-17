import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/lib/api-client';
import { MOCK_STATS } from '@/lib/mock-data';

export function useStats() {
  return useQuery({
    queryKey: ['stats'],
    queryFn: async () => {
      try {
        const response = await apiClient.get<any>('/stats');
        return apiClient.unwrapResponse<any>(response);
      } catch {
        console.warn('API non disponible, utilisation des données de démonstration');
        return MOCK_STATS;
      }
    },
    staleTime: 5 * 60 * 1000,
  });
}
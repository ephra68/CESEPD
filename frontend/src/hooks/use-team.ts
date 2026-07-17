import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/lib/api-client';
import { MOCK_TEAM } from '@/lib/mock-data';

export function useTeam() {
  return useQuery({
    queryKey: ['team'],
    queryFn: async () => {
      try {
        const response = await apiClient.get<any[]>('/consultants');
        return apiClient.unwrapResponse<any[]>(response);
      } catch {
        console.warn('API non disponible, utilisation des données de démonstration');
        return MOCK_TEAM;
      }
    },
    staleTime: 5 * 60 * 1000,
  });
}
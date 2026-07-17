import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/lib/api-client';
import { MOCK_PUBLICATIONS } from '@/lib/mock-data';

export function usePublications() {
  return useQuery({
    queryKey: ['publications'],
    queryFn: async () => {
      try {
        const response = await apiClient.get<any[]>('/publications');
        return apiClient.unwrapResponse<any[]>(response);
      } catch {
        console.warn('API non disponible, utilisation des données de démonstration');
        return MOCK_PUBLICATIONS;
      }
    },
    staleTime: 5 * 60 * 1000,
  });
}
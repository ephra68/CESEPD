import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/lib/api-client';
import type { Publication } from '@/types';
import { MOCK_PUBLICATIONS } from '@/lib/mock-data';

export function usePublications() {
  return useQuery({
    queryKey: ['publications'],
    queryFn: async () => {
      try {
        const response = await apiClient.get<Publication[]>('/publications');
        return apiClient.unwrapResponse<Publication[]>(response);
      } catch {
        console.warn('API non disponible, utilisation des données de démonstration');
        return MOCK_PUBLICATIONS as unknown as Publication[];
      }
    },
    staleTime: 5 * 60 * 1000,
  });
}

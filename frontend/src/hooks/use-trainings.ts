import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/lib/api-client';
import type { Training } from '@/types';
import { MOCK_TRAININGS } from '@/lib/mock-data';

export function useTrainings() {
  return useQuery({
    queryKey: ['trainings'],
    queryFn: async () => {
      try {
        const response = await apiClient.get<Training[]>('/trainings');
        return apiClient.unwrapResponse<Training[]>(response);
      } catch {
        console.warn('API non disponible, utilisation des données de démonstration');
        return MOCK_TRAININGS as unknown as Training[];
      }
    },
    staleTime: 5 * 60 * 1000,
  });
}

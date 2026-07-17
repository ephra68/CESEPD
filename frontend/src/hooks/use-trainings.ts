import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/lib/api-client';
import { MOCK_TRAININGS } from '@/lib/mock-data';

export function useTrainings() {
  return useQuery({
    queryKey: ['trainings'],
    queryFn: async () => {
      try {
        const response = await apiClient.get<any[]>('/trainings');
        return apiClient.unwrapResponse<any[]>(response);
      } catch {
        console.warn('API non disponible, utilisation des données de démonstration');
        return MOCK_TRAININGS;
      }
    },
    staleTime: 5 * 60 * 1000,
  });
}
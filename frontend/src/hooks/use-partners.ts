import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/lib/api-client';
import { MOCK_PARTNERS } from '@/lib/mock-data';

export function usePartners() {
  return useQuery({
    queryKey: ['partners'],
    queryFn: async () => {
      try {
        const response = await apiClient.get<any[]>('/partners');
        return apiClient.unwrapResponse<any[]>(response);
      } catch {
        console.warn('API non disponible, utilisation des données de démonstration');
        return MOCK_PARTNERS;
      }
    },
    staleTime: 5 * 60 * 1000,
  });
}
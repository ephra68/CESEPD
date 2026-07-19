import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/lib/api-client';
import type { Partner } from '@/types';
import { MOCK_PARTNERS } from '@/lib/mock-data';

export function usePartners() {
  return useQuery({
    queryKey: ['partners'],
    queryFn: async () => {
      try {
        const response = await apiClient.get<Partner[]>('/partners');
        return apiClient.unwrapResponse<Partner[]>(response);
      } catch {
        console.warn('API non disponible, utilisation des données de démonstration');
        return MOCK_PARTNERS as unknown as Partner[];
      }
    },
    staleTime: 5 * 60 * 1000,
  });
}

import { useQuery } from '@tanstack/react-query';
import { apiClient, type PaginationParams } from '@/lib/api-client';
import type { Service } from '@/types';
import { MOCK_SERVICES } from '@/lib/mock-data';

export function useServices(params?: PaginationParams) {
  return useQuery({
    queryKey: ['services', params],
    queryFn: async () => {
      try {
        const response = await apiClient.get<Service[]>('/services', params as Record<string, string | number | boolean | undefined>);
        return apiClient.unwrapResponse<Service[]>(response);
      } catch {
        // Fallback aux données mockées si l'API n'est pas disponible
        console.warn('API non disponible, utilisation des données de démonstration');
        return MOCK_SERVICES;
      }
    },
    staleTime: 5 * 60 * 1000,
  });
}

export function useService(slug: string) {
  return useQuery({
    queryKey: ['services', slug],
    queryFn: async () => {
      try {
        const response = await apiClient.get<Service>(`/services/${slug}`);
        return apiClient.unwrapResponse<Service>(response);
      } catch {
        console.warn('API non disponible, utilisation des données de démonstration');
        const mock = MOCK_SERVICES.find(s => s.slug === slug);
        if (!mock) throw new Error('Service non trouvé');
        return mock;
      }
    },
    enabled: !!slug,
  });
}
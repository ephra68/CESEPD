import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/lib/api-client';
import { MOCK_TESTIMONIALS } from '@/lib/mock-data';

export function useTestimonials() {
  return useQuery({
    queryKey: ['testimonials'],
    queryFn: async () => {
      try {
        const response = await apiClient.get<any[]>('/testimonials');
        return apiClient.unwrapResponse<any[]>(response);
      } catch {
        console.warn('API non disponible, utilisation des données de démonstration');
        return MOCK_TESTIMONIALS;
      }
    },
    staleTime: 5 * 60 * 1000,
  });
}
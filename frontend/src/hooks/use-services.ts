import { useQuery } from '@tanstack/react-query';
import { apiClient, type PaginationParams } from '@/lib/api-client';
import type { Service } from '@/types';

export function useServices(params?: PaginationParams) {
  return useQuery({
    queryKey: ['services', params],
    queryFn: async () => {
      const response = await apiClient.get<Service[]>('/services', params as Record<string, string | number | boolean | undefined>);
      return apiClient.unwrapResponse<Service[]>(response);
    },
    staleTime: 5 * 60 * 1000,
  });
}

export function useService(slug: string) {
  return useQuery({
    queryKey: ['services', slug],
    queryFn: async () => {
      const response = await apiClient.get<Service>(`/services/${slug}`);
      return apiClient.unwrapResponse<Service>(response);
    },
    enabled: !!slug,
  });
}
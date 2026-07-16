import { useQuery } from '@tanstack/react-query';
import { apiClient, type PaginationParams } from '@/lib/api-client';
import type { Publication } from '@/types';

export function usePublications(params?: PaginationParams) {
  return useQuery({
    queryKey: ['publications', params],
    queryFn: async () => {
      const response = await apiClient.get<Publication[]>('/publications', params as Record<string, string | number | boolean | undefined>);
      return apiClient.unwrapResponse<Publication[]>(response);
    },
    staleTime: 5 * 60 * 1000,
  });
}

export function usePublication(slug: string) {
  return useQuery({
    queryKey: ['publications', slug],
    queryFn: async () => {
      const response = await apiClient.get<Publication>(`/publications/${slug}`);
      return apiClient.unwrapResponse<Publication>(response);
    },
    enabled: !!slug,
  });
}
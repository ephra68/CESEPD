import { useQuery } from '@tanstack/react-query';
import { apiClient, type PaginationParams } from '@/lib/api-client';
import type { Partner } from '@/types';

export function usePartners(params?: PaginationParams) {
  return useQuery({
    queryKey: ['partners', params],
    queryFn: async () => {
      const response = await apiClient.get<Partner[]>('/partners', params as Record<string, string | number | boolean | undefined>);
      return apiClient.unwrapResponse<Partner[]>(response);
    },
    staleTime: 5 * 60 * 1000,
  });
}
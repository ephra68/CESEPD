import { useQuery } from '@tanstack/react-query';
import { apiClient, type PaginationParams } from '@/lib/api-client';
import type { Opportunity } from '@/types';

export function useOpportunities(params?: PaginationParams) {
  return useQuery({
    queryKey: ['opportunities', params],
    queryFn: async () => {
      const response = await apiClient.get<Opportunity[]>('/opportunities', params as Record<string, string | number | boolean | undefined>);
      return apiClient.unwrapResponse<Opportunity[]>(response);
    },
    staleTime: 5 * 60 * 1000,
  });
}

export function useOpportunity(id: string) {
  return useQuery({
    queryKey: ['opportunities', id],
    queryFn: async () => {
      const response = await apiClient.get<Opportunity>(`/opportunities/${id}`);
      return apiClient.unwrapResponse<Opportunity>(response);
    },
    enabled: !!id,
  });
}
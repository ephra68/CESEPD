import { useQuery } from '@tanstack/react-query';
import { apiClient, type PaginationParams } from '@/lib/api-client';
import type { Consultant } from '@/types';

export function useTeam(params?: PaginationParams) {
  return useQuery({
    queryKey: ['team', params],
    queryFn: async () => {
      const response = await apiClient.get<Consultant[]>('/team', params as Record<string, string | number | boolean | undefined>);
      return apiClient.unwrapResponse<Consultant[]>(response);
    },
    staleTime: 5 * 60 * 1000,
  });
}

export function useTeamMember(id: string) {
  return useQuery({
    queryKey: ['team', id],
    queryFn: async () => {
      const response = await apiClient.get<Consultant>(`/team/${id}`);
      return apiClient.unwrapResponse<Consultant>(response);
    },
    enabled: !!id,
  });
}
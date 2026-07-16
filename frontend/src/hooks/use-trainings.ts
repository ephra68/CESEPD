import { useQuery } from '@tanstack/react-query';
import { apiClient, type PaginationParams } from '@/lib/api-client';
import type { Training } from '@/types';

export function useTrainings(params?: PaginationParams) {
  return useQuery({
    queryKey: ['trainings', params],
    queryFn: async () => {
      const response = await apiClient.get<Training[]>('/trainings', params as Record<string, string | number | boolean | undefined>);
      return apiClient.unwrapResponse<Training[]>(response);
    },
    staleTime: 5 * 60 * 1000,
  });
}

export function useTraining(id: string) {
  return useQuery({
    queryKey: ['trainings', id],
    queryFn: async () => {
      const response = await apiClient.get<Training>(`/trainings/${id}`);
      return apiClient.unwrapResponse<Training>(response);
    },
    enabled: !!id,
  });
}
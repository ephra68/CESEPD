import { useQuery } from '@tanstack/react-query';
import { apiClient, type PaginationParams } from '@/lib/api-client';
import type { Project } from '@/types';

export function useProjects(params?: PaginationParams) {
  return useQuery({
    queryKey: ['projects', params],
    queryFn: async () => {
      const response = await apiClient.get<Project[]>('/projects', params as Record<string, string | number | boolean | undefined>);
      return apiClient.unwrapResponse<Project[]>(response);
    },
    staleTime: 5 * 60 * 1000,
  });
}

export function useProject(slug: string) {
  return useQuery({
    queryKey: ['projects', slug],
    queryFn: async () => {
      const response = await apiClient.get<Project>(`/projects/${slug}`);
      return apiClient.unwrapResponse<Project>(response);
    },
    enabled: !!slug,
  });
}
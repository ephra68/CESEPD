import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/lib/api-client';
import type { Project } from '@/types';
import { MOCK_PROJECTS } from '@/lib/mock-data';

export function useProjects() {
  return useQuery({
    queryKey: ['projects'],
    queryFn: async () => {
      try {
        const response = await apiClient.get<Project[]>('/projects');
        return apiClient.unwrapResponse<Project[]>(response);
      } catch {
        console.warn('API non disponible, utilisation des données de démonstration');
        return MOCK_PROJECTS as unknown as Project[];
      }
    },
    staleTime: 5 * 60 * 1000,
  });
}

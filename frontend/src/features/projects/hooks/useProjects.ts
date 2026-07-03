import { useQuery } from '@tanstack/react-query';
import { projectService } from '../services/projectService';

export function useProjects(params?: Record<string, unknown>) {
  return useQuery({
    queryKey: ['projects', params],
    queryFn: () => projectService.list(params),
  });
}

export function useProject(slug: string) {
  return useQuery({
    queryKey: ['project', slug],
    queryFn: () => projectService.detail(slug),
    enabled: !!slug,
  });
}
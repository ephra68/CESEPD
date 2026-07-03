import { useQuery } from '@tanstack/react-query';
import { publicationService } from '../services/publicationService';

export function usePublications(params?: Record<string, unknown>) {
  return useQuery({
    queryKey: ['publications', params],
    queryFn: () => publicationService.list(params),
  });
}

export function usePublication(slug: string) {
  return useQuery({
    queryKey: ['publication', slug],
    queryFn: () => publicationService.detail(slug),
    enabled: !!slug,
  });
}
import { useQuery } from '@tanstack/react-query';
import { consultantService } from '../services/consultantService';

export function useConsultants(params?: Record<string, unknown>) {
  return useQuery({
    queryKey: ['consultants', params],
    queryFn: () => consultantService.list(params),
  });
}

export function useConsultant(slug: string) {
  return useQuery({
    queryKey: ['consultant', slug],
    queryFn: () => consultantService.detail(slug),
    enabled: !!slug,
  });
}
import { useQuery } from '@tanstack/react-query';
import { opportunityService } from '../services/opportunityService';

export function useOpportunities(params?: Record<string, unknown>) {
  return useQuery({
    queryKey: ['opportunities', params],
    queryFn: () => opportunityService.list(params),
  });
}

export function useOpportunity(slug: string) {
  return useQuery({
    queryKey: ['opportunity', slug],
    queryFn: () => opportunityService.detail(slug),
    enabled: !!slug,
  });
}
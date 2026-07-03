import { useQuery } from '@tanstack/react-query';
import { serviceService } from '../services/serviceService';

export function useServices(params?: Record<string, unknown>) {
  return useQuery({
    queryKey: ['services', params],
    queryFn: () => serviceService.list(params),
  });
}

export function useService(slug: string) {
  return useQuery({
    queryKey: ['service', slug],
    queryFn: () => serviceService.detail(slug),
    enabled: !!slug,
  });
}
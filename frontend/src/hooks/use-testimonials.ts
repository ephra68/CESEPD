import { useQuery } from '@tanstack/react-query';
import { apiClient, type PaginationParams } from '@/lib/api-client';
import type { Testimonial } from '@/types';

export function useTestimonials(params?: PaginationParams) {
  return useQuery({
    queryKey: ['testimonials', params],
    queryFn: async () => {
      const response = await apiClient.get<Testimonial[]>('/testimonials', params as Record<string, string | number | boolean | undefined>);
      return apiClient.unwrapResponse<Testimonial[]>(response);
    },
    staleTime: 5 * 60 * 1000,
  });
}

export function useTestimonial(id: string) {
  return useQuery({
    queryKey: ['testimonials', id],
    queryFn: async () => {
      const response = await apiClient.get<Testimonial>(`/testimonials/${id}`);
      return apiClient.unwrapResponse<Testimonial>(response);
    },
    enabled: !!id,
  });
}
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@/lib/api-client';
import type { Testimonial } from '@/types';

export function useAdminTestimonials() {
  const queryClient = useQueryClient();

  const createMutation = useMutation({
    mutationFn: async (data: Omit<Testimonial, 'id' | 'created_at' | 'updated_at'>) => {
      const response = await apiClient.post<Testimonial>('/admin/testimonials', data);
      return apiClient.unwrapResponse<Testimonial>(response);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['testimonials'] });
    },
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, data }: { id: number; data: Partial<Testimonial> }) => {
      const response = await apiClient.put<Testimonial>(`/admin/testimonials/${id}`, data);
      return apiClient.unwrapResponse<Testimonial>(response);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['testimonials'] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: number) => {
      const response = await apiClient.delete(`/admin/testimonials/${id}`);
      return apiClient.unwrapResponse(response);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['testimonials'] });
    },
  });

  return {
    createTestimonial: createMutation.mutate,
    updateTestimonial: updateMutation.mutate,
    deleteTestimonial: deleteMutation.mutate,
    isCreating: createMutation.isPending,
    isUpdating: updateMutation.isPending,
    isDeleting: deleteMutation.isPending,
  };
}
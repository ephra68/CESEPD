import { useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@/lib/api-client';
import type { Publication } from '@/types';

export function useAdminPublications() {
  const queryClient = useQueryClient();

  const createMutation = useMutation({
    mutationFn: async (data: Omit<Publication, 'id' | 'created_at' | 'updated_at'>) => {
      const response = await apiClient.post<Publication>('/admin/publications', data);
      return apiClient.unwrapResponse<Publication>(response);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['publications'] });
    },
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Partial<Publication> }) => {
      const response = await apiClient.put<Publication>(`/admin/publications/${id}`, data);
      return apiClient.unwrapResponse<Publication>(response);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['publications'] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const response = await apiClient.delete(`/admin/publications/${id}`);
      return apiClient.unwrapResponse(response);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['publications'] });
    },
  });

  return {
    createPublication: createMutation.mutate,
    updatePublication: updateMutation.mutate,
    deletePublication: deleteMutation.mutate,
    isCreating: createMutation.isPending,
    isUpdating: updateMutation.isPending,
    isDeleting: deleteMutation.isPending,
  };
}
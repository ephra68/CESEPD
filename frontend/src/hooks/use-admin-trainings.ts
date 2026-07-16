import { useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@/lib/api-client';
import type { Training } from '@/types';

export function useAdminTrainings() {
  const queryClient = useQueryClient();

  const createMutation = useMutation({
    mutationFn: async (data: Omit<Training, 'id' | 'created_at' | 'updated_at'>) => {
      const response = await apiClient.post<Training>('/admin/trainings', data);
      return apiClient.unwrapResponse<Training>(response);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['trainings'] });
    },
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, data }: { id: number; data: Partial<Training> }) => {
      const response = await apiClient.put<Training>(`/admin/trainings/${id}`, data);
      return apiClient.unwrapResponse<Training>(response);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['trainings'] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: number) => {
      const response = await apiClient.delete(`/admin/trainings/${id}`);
      return apiClient.unwrapResponse(response);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['trainings'] });
    },
  });

  return {
    createTraining: createMutation.mutate,
    updateTraining: updateMutation.mutate,
    deleteTraining: deleteMutation.mutate,
    isCreating: createMutation.isPending,
    isUpdating: updateMutation.isPending,
    isDeleting: deleteMutation.isPending,
  };
}
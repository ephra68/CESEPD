import { useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@/lib/api-client';
import type { ContactMessage } from '@/types';

export function useContact() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: Omit<ContactMessage, 'id' | 'is_read' | 'created_at' | 'updated_at'>) => {
      const response = await apiClient.post<ContactMessage>('/contact', data);
      return apiClient.unwrapResponse<ContactMessage>(response);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['contact'] });
    },
  });
}
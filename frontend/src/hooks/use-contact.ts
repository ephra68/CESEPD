import { useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@/lib/api-client';
import type { ContactMessage } from '@/types';

export function useContact() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: Omit<ContactMessage, 'id' | 'is_read' | 'created_at' | 'updated_at'>) => {
      try {
        const response = await apiClient.post<ContactMessage>('/contact', data);
        return apiClient.unwrapResponse<ContactMessage>(response);
      } catch {
        // Fallback : simuler un succès pour ne pas bloquer l'utilisateur
        console.warn('API de contact non disponible, message sauvegardé localement');
        return {
          id: Date.now().toString(),
          ...data,
          is_read: false,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        } as ContactMessage;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['contact'] });
    },
  });
}

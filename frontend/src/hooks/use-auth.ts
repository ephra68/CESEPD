import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@/lib/api-client';
import { User, LoginCredentials, AuthResponse } from '@/types';

export function useAuth() {
  const queryClient = useQueryClient();

  // Récupérer l'utilisateur connecté
  const { data: user, isLoading: userLoading } = useQuery({
    queryKey: ['auth', 'user'],
    queryFn: async () => {
      const response = await apiClient.get<User>('/user');
      return apiClient.unwrapResponse<User>(response);
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: false,
  });

  // Login
  const loginMutation = useMutation({
    mutationFn: async (credentials: LoginCredentials) => {
      // Étape 1: Récupérer le cookie CSRF
      await apiClient.get('/sanctum/csrf-cookie');
      
      // Étape 2: Se connecter
      const response = await apiClient.post<AuthResponse>('/login', {
        email: credentials.email,
        password: credentials.password,
      });
      
      return apiClient.unwrapResponse<AuthResponse>(response);
    },
    onSuccess: () => {
      // Invalider le cache et recharger l'utilisateur
      queryClient.invalidateQueries({ queryKey: ['auth'] });
    },
  });

  // Logout
  const logoutMutation = useMutation({
    mutationFn: async () => {
      await apiClient.post('/logout');
    },
    onSuccess: () => {
      // Nettoyer le cache
      queryClient.clear();
    },
  });

  return {
    user,
    isLoading: userLoading,
    isAuthenticated: !!user,
    login: loginMutation.mutate,
    logout: logoutMutation.mutate,
    isLoggingIn: loginMutation.isPending,
    isLoggingOut: logoutMutation.isPending,
    loginError: loginMutation.error,
  };
}
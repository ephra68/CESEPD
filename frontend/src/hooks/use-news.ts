import { useQuery } from '@tanstack/react-query';
import { apiClient, type PaginationParams } from '@/lib/api-client';
import type { News } from '@/types';

export function useNews(params?: PaginationParams) {
  return useQuery({
    queryKey: ['news', params],
    queryFn: () => apiClient.get<News[]>('/news', params as Record<string, string | number | boolean | undefined>),
    staleTime: 5 * 60 * 1000,
  });
}

export function useNewsItem(slug: string) {
  return useQuery({
    queryKey: ['news', slug],
    queryFn: () => apiClient.get<News>(`/news/${slug}`),
    enabled: !!slug,
  });
}
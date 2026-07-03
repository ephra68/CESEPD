import { useQuery } from '@tanstack/react-query';
import { newsService } from '../services/newsService';

export function useNewsList(params?: Record<string, unknown>) {
  return useQuery({
    queryKey: ['news', params],
    queryFn: () => newsService.list(params),
  });
}

export function useNewsItem(slug: string) {
  return useQuery({
    queryKey: ['news', slug],
    queryFn: () => newsService.detail(slug),
    enabled: !!slug,
  });
}
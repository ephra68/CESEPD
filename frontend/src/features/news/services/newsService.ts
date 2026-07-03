import { get, getPaginated } from '../../../services/api';
import type { News } from '../../../types';

export const newsService = {
  list: (params?: Record<string, unknown>) =>
    getPaginated<News>('/news', params),

  detail: (slug: string) =>
    get<News>(`/news/${slug}`),
};
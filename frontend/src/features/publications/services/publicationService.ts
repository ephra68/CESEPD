import { get, getPaginated } from '../../../services/api';
import type { Publication } from '../../../types';

export const publicationService = {
  list: (params?: Record<string, unknown>) =>
    getPaginated<Publication>('/publications', params),

  detail: (slug: string) =>
    get<Publication>(`/publications/${slug}`),
};
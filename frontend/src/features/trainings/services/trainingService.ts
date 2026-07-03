import { get, getPaginated } from '../../../services/api';
import type { Training } from '../../../types';

export const trainingService = {
  list: (params?: Record<string, unknown>) =>
    getPaginated<Training>('/trainings', params),

  detail: (slug: string) =>
    get<Training>(`/trainings/${slug}`),
};
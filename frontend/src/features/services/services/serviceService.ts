import { get, getPaginated } from '../../../services/api';
import type { Service } from '../../../types';

export const serviceService = {
  list: (params?: Record<string, unknown>) =>
    getPaginated<Service>('/services', params),

  detail: (slug: string) =>
    get<Service>(`/services/${slug}`),
};
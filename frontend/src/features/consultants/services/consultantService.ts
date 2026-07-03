import { get, getPaginated } from '../../../services/api';
import type { Consultant } from '../../../types';

export const consultantService = {
  list: (params?: Record<string, unknown>) =>
    getPaginated<Consultant>('/consultants', params),

  detail: (slug: string) =>
    get<Consultant>(`/consultants/${slug}`),
};
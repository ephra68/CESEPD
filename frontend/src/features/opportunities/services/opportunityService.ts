import { get, getPaginated } from '../../../services/api';
import type { Opportunity } from '../../../types';

export const opportunityService = {
  list: (params?: Record<string, unknown>) =>
    getPaginated<Opportunity>('/opportunities', params),

  detail: (slug: string) =>
    get<Opportunity>(`/opportunities/${slug}`),
};
import { get, getPaginated } from '../../../services/api';
import type { Project } from '../../../types';

export const projectService = {
  list: (params?: Record<string, unknown>) =>
    getPaginated<Project>('/projects', params),

  detail: (slug: string) =>
    get<Project>(`/projects/${slug}`),
};
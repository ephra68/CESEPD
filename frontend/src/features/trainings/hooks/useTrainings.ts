import { useQuery } from '@tanstack/react-query';
import { trainingService } from '../services/trainingService';

export function useTrainings(params?: Record<string, unknown>) {
  return useQuery({
    queryKey: ['trainings', params],
    queryFn: () => trainingService.list(params),
  });
}

export function useTraining(slug: string) {
  return useQuery({
    queryKey: ['training', slug],
    queryFn: () => trainingService.detail(slug),
    enabled: !!slug,
  });
}
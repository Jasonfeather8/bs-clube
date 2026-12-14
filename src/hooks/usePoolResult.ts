import { useQuery } from '@tanstack/react-query';
import { poolResultService } from '../services/poolResultService';

export const POOL_RESULT_QUERY_KEY = ['pool-result'];

export function usePoolResult(poolId?: string) {
  return useQuery({
    queryKey: [...POOL_RESULT_QUERY_KEY, poolId ?? 'none'],
    queryFn: () => poolResultService.getByPool(poolId as string),
    enabled: Boolean(poolId),
    staleTime: 1000 * 60 * 2,
  });
}
